import { useSwitch } from "../../utils/public";
//import wire from "../../assets/images/wire-1.svg";
type LightProps = {
  id: string;
};

const Light = ({ id }: LightProps) => {
  const on = useSwitch(id);
  const isOn = on ? "on" : "off";

  return (
    <div className={`light-container ${isOn}`}>
      <div className={`light ${isOn}`}></div>
      <div className="flex">
        <div className="c1"></div>
        <div className="c1"></div>
        <div className="c1"></div>
        <div className="c1"></div>
        <div className="c1"></div>
      </div>
      <div className="flex">
        <div className="c1"></div>
        <div className="c1"></div>
        <div className="c1"></div>
        <div className="c1"></div>
        <div className="c1"></div>
      </div>
      <div className="flex">
        <div className="c1"></div>
        <div className="c1"></div>
        <div className="c1"></div>
        <div className="c1"></div>
        <div className="c1"></div>
      </div>
      <div className="flex">
        <div className="c1"></div>
        <div className="c1"></div>
        <div className="c1"></div>
        <div className="c1"></div>
        <div className="c1"></div>
      </div>
      <div className="flex">
        <div className="c1"></div>
        <div className="c1"></div>
        <div className="c1"></div>
        <div className="c1"></div>
        <div className="c1"></div>
      </div>
    </div>
  );
};

export default Light;
