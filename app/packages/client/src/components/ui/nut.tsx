type KnobProps = {
  deg: number;
};
const Nut = ({deg}:KnobProps) => {
  return (
    <div className="nut-container" 
         style={{ rotate: `${deg}deg` }}
    >
        <div className="nut na"></div>
        <div className="nut nb"></div>
        <div className="nut nc"></div>
        <div className="nut-circle"></div>
    </div>
  )
}

export default Nut