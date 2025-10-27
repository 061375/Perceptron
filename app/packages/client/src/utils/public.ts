// utils/public.ts
import { useSyncExternalStore } from "react";
import type { KnobItem } from "../../../models/models-main";
import { Perceptron } from "./perceptron";


// --- NEW: centralized UI store for switches (and later: lights/meters/knobs) ---
type Listener = () => void;

class PerceptronStore {
  private listeners = new Set<Listener>();
  private switches = new Map<string, boolean>();
  private knobs = new Map<string, KnobItem>();
  private numNodes:number = 0;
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
    this.numNodes = items.length;
    for (const it of items) this.switches.set(String(it.id), it.state);
    this.emit();
  }

  // read
  getKnob(id: string): KnobItem | undefined {
    return this.knobs.get(id);
  }

  // write single
  setKnob(id: string, value: number, isBias:boolean = false) {
    this.knobs.set(id, {id:Number(id),value,isBias});
    this.emit();
  }

  // bulk hydrate (from API)
  hydrateKnobs(items: Array<{ id: number | string; value: number, isBias:boolean | false }>) {
    for (const it of items) this.knobs.set(String(it.id), 
      {id:Number(it.id),value:it.value,isBias:it.isBias});
    this.emit();
  }

  getNumNodes() : number
  {
    return this.numNodes;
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
export function useKnob(id: string): KnobItem | undefined {
  return useSyncExternalStore(
    Store.subscribe,
    () => Store.getKnob(id),
    () => Store.getKnob(id) // server fallback (same)
  );
}
export function usePerceptron(): number {
  return useSyncExternalStore(
    Store.subscribe,
    () => Perceptron.Get(),
    () => Perceptron.Get()
  );
}
