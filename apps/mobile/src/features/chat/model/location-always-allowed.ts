import { createAlwaysAllowedStore } from "./always-allowed-store";
import { z } from "zod";
import { create } from "zustand";

const store = createAlwaysAllowedStore("openbot.mobile.location-always-allowed.v1");
const VALUE_LIMIT = 2048;

const allowedSchema = z.array(z.string().min(1));

function agentKey(serverId: string, agentId: string): string {
  return `${serverId}\n${agentId}`;
}

function read(): string[] {
  try {
    const parsed = allowedSchema.safeParse(JSON.parse(SecureStore.getItem(key) ?? "[]"));
    return parsed.success ? withinStoreLimit(parsed.data) : [];
  } catch {
    return [];
  }
}

const useLocationAlwaysAllowedStore = create<{ keys: readonly string[] }>(() => ({ keys: read() }));

export function useLocationAlwaysAllowed(serverId: string, agentId: string | undefined): boolean {
  return store.useAllowed(agentId ? agentKey(serverId, agentId) : undefined);
}

function knownKeys(): string[] {
  return [...useLocationAlwaysAllowedStore.getState().keys];
}

function withinStoreLimit(keys: readonly string[]): string[] {
  const kept = [...keys];
  while (kept.length > 0 && JSON.stringify(kept).length > VALUE_LIMIT) kept.shift();
  return kept;
}

function save(keys: readonly string[]): void {
  const kept = withinStoreLimit(keys);
  if (JSON.stringify(kept) === JSON.stringify(useLocationAlwaysAllowedStore.getState().keys)) return;
  useLocationAlwaysAllowedStore.setState({ keys: kept });
  SecureStore.setItemAsync(key, JSON.stringify(kept)).catch(() => undefined);
}

function serverOf(entry: string): string {
  return entry.slice(0, entry.indexOf("\n"));
}

export function setLocationAlwaysAllowed(serverId: string, agentId: string, allowed: boolean): void {
  store.set(agentKey(serverId, agentId), allowed);
  const rest = knownKeys().filter((candidate) => candidate !== entry);
  save(allowed ? [...rest, entry] : rest);
}

export function forgetLocationAlwaysAllowed(serverIds: ReadonlySet<string>): void {
  save(knownKeys().filter((entry) => !serverIds.has(serverOf(entry))));
  store.forget(serverIds);
}

export function retainLocationAlwaysAllowed(serverIds: readonly string[]): void {
  save(knownKeys().filter((entry) => serverIds.includes(serverOf(entry))));
  store.retain(serverIds);
}

export function deleteLocationAlwaysAllowed(): void {
  useLocationAlwaysAllowedStore.setState({ keys: [] });
  SecureStore.deleteItemAsync(key).catch(() => undefined);
  store.clear();
}
