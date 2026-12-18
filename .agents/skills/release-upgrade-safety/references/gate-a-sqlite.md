# Gate A — SQLite schema — `src/backend/migrations/`

Triggered by a change to `src/backend/migrations/`, `src/backend/openbot-database-schema.ts`,
`src/backend/openbot-database-schema-history.json`, `src/backend/database/`, or to one of the files
that enforce this gate: `scripts/check-frozen-migrations.ts`, `scripts/frozen-migrations.ts` and the
`check:migrations` step in `.github/workflows/ci.yml`.

- New entries in `MIGRATIONS` must **continue contiguously from the last version at the release
  tag**. Read that number, never remember it:
Each migration is one frozen file `src/backend/migrations/<4-digit version>-<name>.ts`.
`migrations/registry.ts` lists them in order, and `openbot-database-schema.ts` imports `MIGRATIONS`
from it. [src/backend/AGENTS.md](../../../../src/backend/AGENTS.md#frozen-migrations) has the rules.

## The mechanical half: `check:migrations`

```bash
  git show "<tag>:src/backend/openbot-database-schema.ts" | grep -E 'version: [0-9]+' | tail -1
bun run check:migrations -- --tag <tag>
```

  A literal written into this file would go stale the first time a migration ships and would then
  reject the correct number. `validateMigrationRegistry` throws on a gap, so a skipped number is
  loud — but a *reused* one is a migration that never runs on any database that already applied it.
It compares the folder with the release tag and stops on each of these:

  **Quote the whole `<rev>:<path>` argument, and quote it even after you put the tag in a variable.**
  In zsh `$T:src/...` parses as the `:s` substitution modifier and dies with `bad substitution`
  before git runs — and only for paths starting `s`, so `$T:packages/...` works and teaches you the
  wrong lesson. The aborted command prints nothing, which is indistinguishable from a clean read.
  `"${T}:src/..."` is safe in both shells.
- **No shipped migration body may have changed.** Do not grep for `migrateTo` — only
  `migrateToBaselineV8` is spelled that way, so the grep comes back empty on a release that rewrote
  every other one. Derive the bodies from the registry instead:
- a file that the tag has and that changed, moved or went away (`registry.ts` and `migration.ts`
  are the only exceptions; `runtime-values.ts` and the helpers in a migration file are frozen);
- a new migration with a version at or below the newest released version, a gap or a repeated
  version, or a file name and `version`/`name` fields that do not agree;
- an import other than `node:*`, `@openbot/logging`, `./runtime-values`, an earlier migration, or
  `import type` from `./migration`.

  ```bash
  git show "<tag>:src/backend/openbot-database-schema.ts" | grep -E '^\s+up: [a-zA-Z]' | sort -u
  ```
A green result prints `Migrations are frozen: <tag>, <n> released files unchanged.`. Make sure
that `<tag>` is the last released tag, and that `<n>` is the number of files in the folder at the
tag (`git ls-tree --name-only <tag> -- src/backend/migrations/ | wc -l`; 69 at v0.84.0). The text
`no frozen files in the tag yet` means that the check compared with a tag from before the frozen
files (v0.72.0 or older).

  Read every hunk of the diff for each function it names, not the stat. A database that already
  applied version 12 will never apply it again, so an edit to it reaches new installs only and the
  two populations diverge. **One body can be `up:` for several versions** —
  `refreshProviderSessionsForDynamicTools` is currently the migration for 9, 10 and 14 — so a
  one-line edit there rewrites three shipped migrations at once, and the diff shows it as a single
  changed function far from any `version:` line.
Because a migration can import only frozen code, a change to live code cannot change a released
migration. You do not have to find the helpers that a migration calls.

  **The `up:` names are the entry points, not the frozen set — take the transitive closure.** A
  migration body delegates, and the helper it delegates to is as frozen as the body: at the time of
  writing `migrateToBaselineV8` is four lines of `db.prepare` followed by calls to
  `compactConversationHistory`, `compactMailboxHistory`, `migrateProviderSessionsForGrok` and
  `migrateReactionsForActors`, and the first two run `DELETE FROM orchestration_events` and
  `DELETE FROM projection_thread_activities`. Editing one of those changes what an upgrading
  database *deletes*; a new install runs it on an empty database, so it shows nothing there. The
  wrapper's own diff stays clean, so the `up:` list alone reports nothing. Two names against nine is the difference this makes; derive it rather than listing it:
**A change to the checker is a change to this gate.** When the range changes
`scripts/frozen-migrations.ts`, `scripts/check-frozen-migrations.ts`, their test, or the CI step,
read each hunk. Make sure that the check still stops on a changed released file: a weakened check
stays green, and after the tag every later audit starts from the weakened version.

  ```bash
  schema() { git show "${1}:src/backend/openbot-database-schema.ts"; }
  frozen() {
    src=$(schema "$1")
    defs=$(printf '%s\n' "$src" | grep -oE '^function [a-zA-Z0-9_]+' | awk '{print $2}' | sort -u)
    seen=$(printf '%s\n' "$src" | grep -oE '^[[:space:]]+up: [a-zA-Z0-9_]+' | awk '{print $2}' | sort -u)
    n=0
    while [ "$(printf '%s\n' "$seen" | wc -l)" -ne "$n" ]; do
      n=$(printf '%s\n' "$seen" | wc -l)
      for f in $(printf '%s\n' "$seen"); do
        seen="$seen
  $(printf '%s\n' "$src" | awk "/^function $f\\(/,/^}/" | grep -oE '[a-zA-Z0-9_]+\(' | tr -d '(')"
      done
      seen=$(printf '%s\n' "$seen" | sed '/^$/d' | sort -u | grep -Fx -f <(printf '%s\n' "$defs"))
    done
    printf '%s\n' "$seen"
  }
  frozen <tag>
  ```
## The human half

  It iterates to a fixpoint, so a helper added one level deeper is still caught. `for f in $(...)`
  rather than `for f in $seen`: command substitution splits in both shells, bare parameter expansion
  splits only in bash. Run it against the tag, not `HEAD` — the question is what was already shipped.
- **`registry.ts` is not frozen.** Read its hunks. A removed or reordered entry is a migration that
  never runs on a new database, or that runs in the wrong order. `validateMigrationRegistry` throws
  only on a gap.
- **A migration that runs DDL needs its entry in `openbot-database-schema-history.json` in the same
  change.** A new database runs each `MIGRATIONS` entry from the v8 baseline, so there is no second
  schema to update. Older releases built a new database from a separate `LATEST_SCHEMA_SQL`; those
  databases are in `src/backend/released-schemas/releases.json`, and
  `released-schema-upgrade-migration.test.ts` upgrades them.
- **A new migration needs tests.** Data-preservation fixtures for each released source schema, and
  failure, rollback, retry, downgrade, missing-version, foreign-key and integrity coverage, as
  `src/backend/AGENTS.md` says.
- **A migration that deletes or rewrites rows** runs on each installed database, with no backup.
  Read its body for a `DELETE`, a table rebuild or a `VACUUM` (`vacuumAfterCommit`). An empty test
  database does not show the effect.
- Make sure that the downgrade guard still names the new `LATEST_SCHEMA_VERSION`. The test is
  "rejects a database created by a newer application" in `src/backend/openbot-database.test.ts`.

```bash
bun run test:desktop -- src/backend/openbot-database-schema-parity.test.ts
bun run test:desktop -- src/backend/openbot-database.test.ts
```

The parity test makes a new database from an empty file, compares its normalised `sqlite_master`
with the schema that the history records, and checks each recorded entry. If it is green and you
migration is red rather than a support ticket. If it is green and you added DDL, check that you
actually added it to `MIGRATIONS`.
added DDL, make sure that the new file is in `registry.ts`.

**Quote the whole `<rev>:<path>` argument, also when the tag is in a variable.** In zsh,
`$T:src/...` is the `:s` modifier and stops with `bad substitution` before git runs. The command
prints nothing, which looks like a clean result. Write `"${T}:src/..."`.
