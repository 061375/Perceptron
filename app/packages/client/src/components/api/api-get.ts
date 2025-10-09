import axios from "axios";
import { type SwitchItem, type KnobItem } from "../../../../models/models-main.ts";
const api = axios.create({
  baseURL: '',
  withCredentials: false,
});
//type SwitchItem = { id: number;  state: boolean };
export const Get = {
    Switches() {
        return api.get<SwitchItem[]>
            (`/api/get/switches`)
                .then((res)=> res.data); 
    },
    Switch(Id:number) {
        return api.get<boolean>
            (`/api/get/${Id}/switch`)
                .then((res)=> res.data);     
    },
    Knobs() {
        return api.get<KnobItem[]>
            (`/api/get/knobs`)
                .then((res)=> res.data); 
    },
    Knob(Id:number) {
        return api.get<boolean>
            (`/api/get/${Id}/knob`)
                .then((res)=> res.data);     
    }
}