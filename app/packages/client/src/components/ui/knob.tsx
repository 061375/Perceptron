import { useState, useRef, useEffect } from "react";
import { Set } from "../api/api-set";
import { Perceptron } from "../../utils/perceptron";
import { Store } from "../../utils/public";

type KnobProps = {
  id: string;
  /** DB value: normalized perceptron weight in [-1, 1] */
  value: number;
  isBias?: boolean;
};

// --- Mapping helpers ---
// [-1,1]  <->  [0,360) with 0° at the TOP (12 o'clock)
const normToAngle = (norm: number) => {
  const n = Math.max(-1, Math.min(1, norm));
  return (((n + 1) * 180) - 90 + 360) % 360; // shift -90° so 0° is up
};

const angleToNorm = (angle: number) => {
  const a = ((angle + 90) % 360 + 360) % 360; // undo the -90° shift
  return a / 180 - 1;
};


// // If your DB uses [0,1] instead, use these two and remove the ones above:
// const normToAngle = (norm: number) => ((Math.max(0, Math.min(1, norm))) * 360) % 360;
// const angleToNorm = (angle: number) => (((angle % 360) + 360) % 360) / 360;

const Knob = ({ id, value, isBias = false }: KnobProps) => {
  // 'angle' is purely for rendering: 0–360 (float is fine)
  const [angle, setAngle] = useState<number>(() =>
    Number.isFinite(value) ? normToAngle(value) : 0
  );


  const [pending, setPending] = useState(false);

  const startX = useRef(0);
  const startAngle = useRef(0);
  const isDragging = useRef(false);

  const s_isBias = isBias ? "bias" : "";

  // When the normalized value from props changes (e.g., DB push),
  // update the angle for display.
  useEffect(() => {
    if (Number.isFinite(value)) setAngle(normToAngle(value));
  }, [value]);

  const handleMouseDown = (e: React.MouseEvent) => {
    startX.current = e.clientX;
    startAngle.current = angle;
    isDragging.current = true;

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;

    const deltaX = e.clientX - startX.current;
    const sensitivity = 0.5; // deg per pixel; tweak for feel
    const rawAngle = startAngle.current + deltaX * sensitivity;

    // keep it continuous, but store normalized into 0–360 for display
    const newAngle = ((rawAngle % 360) + 360) % 360;
    setAngle(newAngle);
  };

  const handleMouseUp = (e: MouseEvent) => {
    isDragging.current = false;
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);

    const deltaX = e.clientX - startX.current;
    const sensitivity = 0.5;
    const rawAngle = startAngle.current + deltaX * sensitivity;
    const newAngle = ((rawAngle % 360) + 360) % 360;

    // Convert the display angle to normalized value for the DB/API
    const normalized = angleToNorm(newAngle);
    handleKnob(normalized, newAngle);
  };

  // Send normalized value to the backend; keep angle for UI
  const handleKnob = async (normalizedValue: number, displayAngle: number) => {
    if (pending) return;

    setPending(true);

    try {
      // Ensure your API expects the normalized float here:
      await Set.Knob(id, normalizedValue, isBias);
      
      Store.setKnob(id, normalizedValue, isBias);

      // Reflect the final angle in the UI
      setAngle(displayAngle);

      Perceptron.Node(id);
    
    } catch (err) {
      console.error("Failed to set knob value:", err);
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
                cursor: pending ? "not-allowed" : "grab",
                pointerEvents: pending ? "none" : "auto",
              }}
              aria-valuenow={angle}
              aria-valuemin={0}
              aria-valuemax={360}
              role="slider"
            >
              <div className="knob-e"></div>
            </div>
          </div>
        </div>
      </div>
      {/* Optional debug readouts:
      <div className="mt-2 text-xs opacity-70">
        angle: {angle.toFixed(2)}° &nbsp;|&nbsp; norm: {angleToNorm(angle).toFixed(4)}
      </div>
      */}
    </div>
  );
};

export default Knob;
