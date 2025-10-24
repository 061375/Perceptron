import { useEffect } from 'react'
import './App.css'
import KnobBoard from './components/ui/knobboard'
import LightBoard from './components/ui/lightboard'
import Meter from './components/ui/meter'
import ToggleBoard from './components/ui/toggleboard'
import { Perceptron } from './utils/perceptron'


function App() {
  useEffect(() => {
    // hydrate once on mount
    Perceptron.PopulateNodes();
  }, []);
  return (
    <>
      <div id="lens-flare"></div>
      <div id="base-board">
        <div className="flex">
          <div className="c1">
            <ToggleBoard bgpos={{ x: 3000, y: -200 }} />
          </div>
          <div className="c1"></div>
          <div className="c1">
            <LightBoard />
          </div>
          <div className="c1"></div>
          <div className="c1">
            <KnobBoard bgpos={{ x: 155, y: -200 }} />
          </div>
          <div className="c1"></div>
          <div className="c1">
            <Meter />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
