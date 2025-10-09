import { useState, useRef, useEffect } from "react";
import { Set } from "../api/api-set";

type KnobProps = {
  id: string;
  value:number,
  isBias?: boolean;
};

const Knob = ({ id, value, isBias = false }: KnobProps) => {
  const [angle, setAngle] = useState(() => (Number.isFinite(value) ? value : 0));
  const [pending, setPending] = useState(false);
  const startX = useRef(0);
  const startAngle = useRef(0);
  const isDragging = useRef(false);
  const s_isBias = isBias ? "bias" : "";

  useEffect(() => {
    if (Number.isFinite(value)) setAngle(value);
  }, [value]);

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

    const deltaX = e.clientX - startX.current;
    const sensitivity = 0.5; // 0.5° per pixel (fine-tune as needed)
    const newAngle = startAngle.current + deltaX * sensitivity;

    // Normalize to 0–360 but keep it floating point
    const normalizedAngle = ((newAngle % 360) + 360) % 360;

    setAngle(normalizedAngle);
  };

  const handleMouseUp = (e: MouseEvent) => {
    isDragging.current = false;
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);

    const deltaX = e.clientX - startX.current;
    const sensitivity = 0.5;
    let newAngle = startAngle.current + deltaX * sensitivity;

    // normalize to 0–360 float
    newAngle = ((newAngle % 360) + 360) % 360;

    // optionally convert to -1.0 .. 1.0 for perceptron input
    const normalizedValue = (newAngle / 180) - 1;

    handleKnob(normalizedValue);
  };


  const handleKnob = async (newAngle:number) => {
      if (pending) return;
      setPending(true);
  
      try {
        // Fire the API: Set.Switch(Id:number, state:boolean)
        await Set.Knob(id, newAngle);
        // Update local UI state after the call succeeds
        setAngle(newAngle);
      } catch (err) {
        console.error("Failed to toggle switch:", err);
        // Optional: show a toast/snackbar here
      } finally {
        setPending(false);
      }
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
