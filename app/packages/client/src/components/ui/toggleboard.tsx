import { radialGradient } from "../../utils/gradients";
import Nut from "./nut";
import Toggles from "./toggles";

type ToggleBoardProps = {
  bgpos: { x: number; y: number };
  colors?: { start: string; end: string }; // optional, defaults to black/white
};

const ToggleBoard = ({ bgpos, colors = { start: "#e6d1b8", end: "black" } }: ToggleBoardProps) => {
  return (
    <div id="toggle-board"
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
          <Toggles />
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

export default ToggleBoard;
