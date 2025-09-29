import Knob from "./knob";
const Knobs = () => {
  return (
    <div className="flex">
        <div className="c1"></div>
        <div className="c1 knobs">
        <div className="flex">
            <Knob id={1}/>
            <Knob id={1}/>
            <Knob id={1}/>
            <Knob id={1}/>
        </div>
        <div className="flex">
            <Knob id={1}/>
            <Knob id={1}/>
            <Knob id={1}/>
            <Knob id={1}/>
        </div>
        <div className="flex">
            <Knob id={1}/>
            <Knob id={1}/>
            <Knob id={1}/>
            <Knob id={1}/>
        </div>
        <div className="flex">
            <Knob id={1}/>
            <Knob id={1}/>
            <Knob id={1}/>
            <Knob id={1}/>
        </div>
        <div className="flex">
            <div className="c6"></div>
            <Knob id={1} isBias={true} />
            <div className="c6"></div>
        </div>
        </div>
        <div className="c1"></div>
    </div>
  )
}

export default Knobs