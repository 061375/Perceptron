import { useState } from "react";
import { Set } from "../api/api-set";
import { Store, useSwitch } from "../../utils/public";
import toggleOn from "../../assets/images/toggle-on.png";
import toggleOff from "../../assets/images/toggle-off.png";
import { Perceptron } from "../../utils/perceptron";

type ToggleProps = {
  id: string;     // make this a number to match Set.Switch signature
  on: boolean;
};

const Toggle = ({ id, on }: ToggleProps) => {
  const storeIsOn = useSwitch(id);
  const effectiveIsOn = storeIsOn ?? on;
  const [pending, setPending] = useState(false);

  const handleToggle = async () => {
    if (pending) return;
    //const next = !isOn;
    const next = !effectiveIsOn;
    setPending(true);

    try {
      Store.setSwitch(id, next);
      Perceptron.Node(id);
      await Set.Switch(id, next);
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
        src={effectiveIsOn ? toggleOn : toggleOff}
        alt={effectiveIsOn ? "Switch is on" : "Switch is off"}
        onClick={handleToggle}
        role="button"
        tabIndex={0}
        aria-pressed={effectiveIsOn}
        style={{ cursor: pending ? "not-allowed" : "pointer", opacity: pending ? 0.7 : 1 }}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleToggle()}
      />
    </div>
  );
};

export default Toggle;
