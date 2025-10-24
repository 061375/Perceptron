import { type KnobItem, type Nodes } from "../../../models/models-main";
import { Store } from "./public";
import { Get } from "../components/api/api-get";

const nodes: Nodes = {};
let result = 0;
let bias_id = "";
let bias_value = 0;        // <- cache bias value from API
// let first = true;
// let bias = 0;
let hydrated = false;
export const Perceptron = {
  async Node(id: string) {
    //console.log("Perceptron", "Node", id);

    // if (first) {
    //   await this.PopulateNodes();   // <- IMPORTANT: await hydration
    // }

    // live reads from Store are OK now, but fall back to cached bias
    const x = Store.getSwitch(id);
    const w = Store.getKnob(id);
    const b = Store.getKnob(bias_id);

    result = 0;

    // If we have a non-bias knob for this id, refresh that node entry
    if (w && !w.isBias) {
      nodes[id] = {
        x: x ? 1 : 0,
        w: w.value,
      };
    }

    // Sum over the hydrated set
    for (const value of Object.values(nodes)) {
      result += value.w * value.x;
    }

    // Add bias (prefer Store, fall back to cached API value)
    const bVal = b?.value ?? bias_value ?? 0;
    result += bVal;

    //console.log("result", result, bVal);
  },

  async PopulateNodes() {
    if (hydrated) return;
    hydrated = true;
    console.log("Perceptron", "PopulateNodes");
    //first = false;

    const list = await Get.Knobs(); // <- get fresh data once

    // Reset nodes in place (keep reference)
    for (const key of Object.keys(nodes)) delete nodes[key];

    for (const data of list as KnobItem[]) {
      if (data.isBias) {
        bias_id = String(data.id);
        bias_value = data.value;    // <- cache bias from API
        Store.setKnob(String(data.id), data.value);
        continue;
      }

      // Use the API's knob value directly to hydrate nodes
      const x = Store.getSwitch(String(data.id));

      // TODO: this can be done better
      Store.setSwitch(String(data.id), x);
      Store.setKnob(String(data.id),data.value);

      nodes[String(data.id)] = {
        x: x ? 1 : 0,
        w: data.value,
      };
    }

    console.log("hydrated nodes:", nodes, "bias:", bias_id, bias_value);
  },

  Get() {
    const gain = 0.2;
    // after computing result
    const activated = Math.tanh(result * gain);

    // log both for debugging
    //console.log("raw sum:", result, "activated:", activated);
    const dump = {
      result:result,
      activated:activated,
      bias:bias_value,
      nodes:nodes
    }
    const json = JSON.stringify(dump);
    console.log(json)
    return activated;

  },

  SetBiasId(id: string) {
    bias_id = id;
  },
};
