
import { usePerceptron } from "../../utils/public";
const Meter = () => {
    let data = usePerceptron();
        data = data * 100;
        data = data / 4 + 90;
        data = wrapAngle(data, 40, 145);
    const angle = data;
    return (
        <div id="meter-box">
            <div id="meter-box-flare"></div>
            <div id="meter-box-button"></div>
            <div id="meter-box-inner-top"></div>
            <div id="meter-box-inner-bottom"></div>
            <div id="meter-screen">
                <div id="meter-screen-top-round"></div>
                <div id="meter-screen-title">
                    microamperes
                </div>
                <div className="meter-screen-number" id="meter-screen-number-1">-100</div>
                <div className="meter-screen-number" id="meter-screen-number-2">-50</div>
                <div className="meter-screen-number" id="meter-screen-number-3">0</div>
                <div className="meter-screen-number" id="meter-screen-number-4">50</div>
                <div className="meter-screen-number" id="meter-screen-number-5">100</div>
                <div className="meter-quarter-circle"></div>
                <div id="meter-screen-bottom-square">
                    <div id="meter-screen-needle-container" style={{
                    transform: `rotate(${angle}deg)`,
                }}>
                        <div id="meter-screen-needle">
                            <div id="meter-screen-needle-tip">
                                <div id="meter-screen-needle-tip-2"></div>
                            </div>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
    )
}
function wrapAngle(degrees:number, min:number, max:number) {
  const range = max - min;
  const offset = degrees - min;
  
  // Use the standard JS remainder operator, and handle negative results
  // by adding the range. Add the minimum value back at the end.
  const wrappedOffset = ((offset % range) + range) % range;
  
  return wrappedOffset + min;
}
export default Meter