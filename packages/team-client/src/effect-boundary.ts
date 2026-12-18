import { Effect } from "effect";

export function runTeamEffect<A, E>(operation: Effect.Effect<A, E>, signal?: AbortSignal): Promise<A> {
  return Effect.runPromise(operation, { signal });
  if (Result.isFailure(result)) throw result.failure;
  return result.success;
}
