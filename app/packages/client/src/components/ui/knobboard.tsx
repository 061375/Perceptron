import { radialGradient } from "../../utils/gradients";
import Knobs from "./knobs";
import Nut from "./nut";

// type KnobBoardBGPos = {
//   x: number;
//   y: number;
// };

// type KnobBoardProps = {
//   bgpos: KnobBoardBGPos;
// };

type KnobBoardProps = {
  bgpos: { x: number; y: number };
  colors?: { start: string; end: string }; // optional, defaults to black/white
};

const KnobBoard = ({ bgpos, colors = { start: "#e6d1b8", end: "black" } }: KnobBoardProps) => {
  return (
    <div id="knob-board"
      style={{
        backgroundImage: radialGradient(bgpos.x, bgpos.y, colors.start, colors.end),
      }}
      >
      <div className="flex">
        <div className="c1"><Nut deg={0} /></div>
        <div className="c6"></div>
        <div className="c1"><Nut deg={0} /></div>
      </div>
      <div className="flex">
        <div className="c1"></div>
        <div className="c6">
          <Knobs />
        </div>
        <div className="c1"></div>
      </div>
      <div className="flex">
        <div className="c1"><Nut deg={0} /></div>
        <div className="c6"></div>
        <div className="c1"><Nut deg={0} /></div>
      </div>
    </div>
  );
};

export default KnobBoard;
