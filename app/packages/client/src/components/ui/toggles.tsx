import { useEffect, useState } from "react";
import Toggle from "./toggle";
import { Get } from "../api/api-get";
import { type SwitchItem } from "../../../../models/models-main";

//type SwitchItem = { id: number; state: boolean };

const Toggles = ({ perRow = 4 }: { perRow?: number }) => {
  const [switches, setSwitches] = useState<SwitchItem[]>([]);

  useEffect(() => {
    // Fetch switches on mount
    Get.Switches().then(setSwitches).catch((err) => {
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
