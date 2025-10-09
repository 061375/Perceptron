import Light from "./light"
import { useEffect, useState } from "react";
import { type SwitchItem } from "../../../../models/models-main";
import { Get } from "../api/api-get";

const LightBoard = ({ perRow = 4 }: { perRow?: number }) => {
    const [switches, setSwitches] = useState<SwitchItem[]>([]);
    useEffect(() => {
        Get.Switches()
          .then((data) => {
            setSwitches(data);
          })
          .catch((err) => {
            console.error("Failed to load switches:", err);
          });
      }, []);
    const rows: SwitchItem[][] = [];
    for (let i = 0; i < switches.length; i += perRow) {
        rows.push(switches.slice(i, i + perRow));
    }
    return (
        <div id="light-board">
            {rows.map((row, rowIndex) => (
            <div className="flex" key={rowIndex}>
                {row.map((sw) => (
                <Light key={sw.id} id={String(sw.id)} />
                ))}
            </div>
            ))}
        </div>
    );
}

export default LightBoard