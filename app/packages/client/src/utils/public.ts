// utils/public.ts
import { useSyncExternalStore } from "react";

// --- NEW: centralized UI store for switches (and later: lights/meters/knobs) ---
type Listener = () => void;

class PerceptronStore {
  private listeners = new Set<Listener>();
  private switches = new Map<string, boolean>();

  // subscribe/unsubscribe (required by useSyncExternalStore)
  subscribe = (fn: Listener) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };

  private emit() {
    for (const fn of this.listeners) fn();
  }

  // read
  getSwitch(id: string): boolean {
    return this.switches.get(id) ?? false;
  }

  // write single
  setSwitch(id: string, on: boolean) {
    this.switches.set(id, on);
    this.emit();
  }

  // bulk hydrate (from API)
  hydrateSwitches(items: Array<{ id: number | string; state: boolean }>) {
    for (const it of items) this.switches.set(String(it.id), it.state);
    this.emit();
  }
}

export const Store = new PerceptronStore();

// React selector hooks
export function useSwitch(id: string): boolean {
  return useSyncExternalStore(
    Store.subscribe,
    () => Store.getSwitch(id),
    () => Store.getSwitch(id) // server fallback (same)
  );
}
