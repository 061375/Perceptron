import { useState } from "react";
import { Set } from "../api/api-set";
import toggleOn from "../../assets/images/toggle-on.png";
import toggleOff from "../../assets/images/toggle-off.png";

type ToggleProps = {
  id: string;     // make this a number to match Set.Switch signature
  on: boolean;
};

const Toggle = ({ id, on }: ToggleProps) => {
  const [isOn, setIsOn] = useState(on);     // initialize from props
  const [pending, setPending] = useState(false);

  const handleToggle = async () => {
    if (pending) return;
    const next = !isOn;
    setPending(true);

    try {
      // Fire the API: Set.Switch(Id:number, state:boolean)
      await Set.Switch(id, next);
      // Update local UI state after the call succeeds
      setIsOn(next);
    } catch (err) {
      console.error("Failed to toggle switch:", err);
      // Optional: show a toast/snackbar here
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="c1">
      <img
        id={String(id)}
        className="switch"
        src={isOn ? toggleOn : toggleOff}
        alt={isOn ? "Switch is on" : "Switch is off"}
        onClick={handleToggle}
        role="button"
        tabIndex={0}
        aria-pressed={isOn}
        style={{ cursor: pending ? "not-allowed" : "pointer", opacity: pending ? 0.7 : 1 }}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleToggle()}
      />
    </div>
  );
};

export default Toggle;
