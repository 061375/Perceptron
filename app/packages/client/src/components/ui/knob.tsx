type KnobProps = {
  id: number;
};
const Knob = ({id}:KnobProps) => {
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
                    <div className="knob-d" id={`knob-handle${id}`}>
                        <div className="knob-e"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Knob