import { useEffect, useState } from "react";
import Toggle from "./toggle";
import { Get } from "../api/api-get";
import { Store } from "../../utils/public";
import { type SwitchItem } from "../../../../models/models-main";

const Toggles = ({ perRow = 4 }: { perRow?: number }) => {
  const [switches, setSwitches] = useState<SwitchItem[]>([]);

  useEffect(() => {
    Get.Switches()
      .then((data) => {
        setSwitches(data);
        Store.hydrateSwitches(data.map(d => ({ id: d.id, state: d.state }))); // <-- NEW
      })
      .catch((err) => {
        console.error("Failed to load switches:", err);
      });
  }, []);

  // Split switches into rows of N (perRow)
  const rows: SwitchItem[][] = [];
  for (let i = 0; i < switches.length; i += perRow) {
    rows.push(switches.slice(i, i + perRow));
  }

  return (
    <div className="flex">
      <div className="c1"></div>
      <div className="c1 switches">
        {rows.map((row, rowIndex) => (
          <div className="flex" key={rowIndex}>
            {row.map((sw) => (
              <Toggle key={sw.id} id={String(sw.id)} on={sw.state} />
            ))}
          </div>
        ))}
      </div>
      <div className="c1"></div>
    </div>
  );
};

export default Toggles;
