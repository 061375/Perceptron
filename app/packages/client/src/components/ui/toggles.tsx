import Toggle from "./toggle";
const Toggles = () => {
  return (
    <div className="flex">
        <div className="c1"></div>
        <div className="c1 switches">
        <div className="flex">
            <Toggle  />
            <Toggle  />
            <Toggle  />
            <Toggle  />
        </div>
        <div className="flex">
            <Toggle  />
            <Toggle  />
            <Toggle  />
            <Toggle  />
        </div>
        <div className="flex">
            <Toggle  />
            <Toggle  />
            <Toggle  />
            <Toggle  />
        </div>
        <div className="flex">
            <Toggle  />
            <Toggle  />
            <Toggle  />
            <Toggle  />
        </div>
        </div>
        <div className="c1"></div>
    </div>
  )
}

export default Toggles