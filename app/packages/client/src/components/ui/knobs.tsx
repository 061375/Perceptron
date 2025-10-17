import { useEffect, useState } from "react";
import Knob from "./knob";
import { Get } from "../api/api-get";
import { type KnobItem } from "../../../../models/models-main";
import { Perceptron } from "../../utils/perceptron";


export default function Knobs({ perRow = 4 }: { perRow?: number }) {
  const [knobs, setKnobs] = useState<KnobItem[]>([]);
    let biasKnobId = 0;
    let biasKnobValue = 0;
    useEffect(() => {
      // Fetch switches on mount
      Get.Knobs().then(setKnobs).catch((err) => {
        console.error("Failed to load knobs:", err);
      });
    }, []);
  
    // Split switches into rows of N (perRow)
    const rows: KnobItem[][] = [];
    for (let i = 0; i < knobs.length; i += perRow) {
      
      if(knobs[i].isBias){
        biasKnobId = knobs[i].id;
        biasKnobValue = knobs[i].value;
        Perceptron.SetBiasId(String(knobs[i].id));
      }else{
        rows.push(knobs.slice(i, i + perRow));
      }
    }
  return (
    <div className="flex">
      <div className="c1"></div>
      <div className="c1 knobs">
        {rows.map((row, rowIndex) => (
          <div className="flex" key={rowIndex}>
            {row.map((tl) => (
              <Knob key={tl.id} id={tl.id.toString()} value={tl.value} />
            ))}
          </div>
        ))}
        <div className="flex">
          <div className="c6"></div>
          <Knob id={biasKnobId.toString()} isBias value={biasKnobValue} />
          <div className="c6"></div>
        </div>
      </div>
      <div className="c1"></div>
    </div>
  );
}
