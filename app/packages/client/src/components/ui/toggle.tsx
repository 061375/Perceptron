import { useState } from "react";
import toggleOn from "../../assets/images/toggle-on.png";
import toggleOff from "../../assets/images/toggle-off.png";

type ToggleProps = {
  on: boolean;
};

const Toggle = ({ on }: ToggleProps) => {

  const [isOn = on, setIsOn] = useState(false);

  return (
    <div className="c1">
      <img
        className="switch"
        src={isOn ? toggleOn : toggleOff}
        onClick={() => setIsOn(!isOn)}
        style={{ cursor: "pointer" }} // makes it feel clickable
      />
    </div>
  );
};

export default Toggle;
