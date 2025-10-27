import { useEffect } from 'react'
import './App.css'
import KnobBoard from './components/ui/knobboard'
import LightBoard from './components/ui/lightboard'
import Meter from './components/ui/meter'
import ToggleBoard from './components/ui/toggleboard'
import { Perceptron } from './utils/perceptron'
import { Store } from './utils/public';
let numNodesInit:number = 0;

function App() {
  useEffect(() => {
    // hydrate once on mount
    Perceptron.PopulateNodes();
    numNodesInit = Store.getNumNodes()
  }, []);
  return (
    <>
    <div id="admin_container">
        <div id="nav_container">
          <div id="nav">
            <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" 
            ><path d="M20 5H4a1 1 0 000 2h16a1 1 0 100-2Zm0 6H4a1 1 0 000 2h16a1 1 0 000-2Zm0 6H4a1 1 0 000 2h16a1 1 0 000-2Z"></path></svg>
          </div>
        </div>
        <div id="admin">
          <div className="flex">
            <div className="c6">
              <label htmlFor="num_nodes">
                Number of Nodes
                <br />
                <input type="range" min="2" max="16" value={numNodesInit} />
              </label>
            </div>
            <div className="c1"></div>
            <div className="c1">
              <input type="button" value="Update" />
            </div>
          </div>
        </div>
      </div>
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
