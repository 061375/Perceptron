import axios from "axios";

const api = axios.create({
  baseURL: '',
  withCredentials: false,
});

export const Set = {
  Switch(id: string, state: boolean) {
    return api.post(`/api/set/${id}/switch`, { state }).then(r => r.data);
  },
  Knob(id: string, value: number, isBias:boolean) {
    return api.post(`/api/set/${id}/knob`, { value, isBias }).then(r => r.data);
  },
};
