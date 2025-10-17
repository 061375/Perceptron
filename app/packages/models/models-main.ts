export type SwitchItem = { id: number;  state: boolean };
export type KnobItem = { id:number; value:number, isBias:boolean };
export type Nodes = {[key: string]: Node }
export type Node = {w:number, x:number}