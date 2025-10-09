import Knob from "./knob";
import { Get } from "../../utils/public";

// simple helper to chunk an array into groups of N
function chunk<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

export default function Knobs() {
  // generate however many ids you want (example: 16 for now)
  const ids: number[] = Array.from({ length: 16 }, () => Get.KnobId());
  console.log('ids',ids)

  // group them in rows of 4 *for now* (change "4" to anything later)
  const rows = chunk(ids, 4);

  return (
    <div className="flex">
      <div className="c1"></div>
      <div className="c1 knobs">
        {rows.map((row, rowIndex) => (
          <div className="flex" key={rowIndex}>
            {row.map((id) => (
              <Knob key={id} id={id.toString()} />
            ))}
          </div>
        ))}
        <div className="flex">
          <div className="c6"></div>
          <Knob id={Get.KnobId().toString()} isBias />
          <div className="c6"></div>
        </div>
      </div>
      <div className="c1"></div>
    </div>
  );
}
