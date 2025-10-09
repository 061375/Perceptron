import { useState, useRef } from "react";

type KnobProps = {
  id: string;
  isBias?: boolean;
};

const Knob = ({ id, isBias = false }: KnobProps) => {
  const [angle, setAngle] = useState(0);
  const startX = useRef(0);
  const startAngle = useRef(0);
  const isDragging = useRef(false);
  const s_isBias = isBias ? "bias" : "";
  const handleMouseDown = (e: React.MouseEvent) => {
    startX.current = e.clientX;
    startAngle.current = angle;
    isDragging.current = true;

    // Listen on document so dragging still works even if cursor leaves knob
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;

    const deltaX = e.clientX - startX.current; // movement left/right
    const newAngle = startAngle.current + deltaX; // 1px = 1deg (adjust as needed)
    setAngle(newAngle);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };

  return (
    <div className="c1">
      <div className="knob-a">
        <div className="knob-number knob-n1">0</div>
        <div className="knob-number knob-n2">10</div>
        <div className="knob-number knob-n3">30</div>
        <div className="knob-number knob-n4">-30</div>
        <div className="knob-number knob-n5">-10</div>
        <div className="knob-marker knob-m1"></div>
        <div className="knob-marker knob-m2"></div>
        <div className="knob-marker knob-m3"></div>
        <div className="knob-marker knob-m4"></div>
        <div className="knob-b">
          <div className="knob-c">
            <div
              className={`knob-d ${s_isBias}`}
              id={`knob-handle${id}`}
              data-id={id}
              onMouseDown={handleMouseDown}
              style={{
                transform: `rotate(${angle}deg)`,
                cursor: "grab",
              }}
            >
              <div className="knob-e"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Knob;
