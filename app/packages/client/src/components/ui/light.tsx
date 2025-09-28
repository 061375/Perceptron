type LightProps = {
  on: boolean;
};

const Light = ({ on }: LightProps) => {
  const isOn = on ? "on" : "off";

  return (
    <div className={`flex light-container ${isOn}`}>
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
