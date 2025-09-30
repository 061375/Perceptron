import Toggle from "./toggle";
const Toggles = () => {
  return (
    <div className="flex">
        <div className="c1"></div>
        <div className="c1 switches">
        <div className="flex">
            <Toggle on={false} />
            <Toggle on={true} />
            <Toggle on={true} />
            <Toggle on={true} />
        </div>
        <div className="flex">
            <Toggle on={false} />
            <Toggle on={false} />
            <Toggle on={true} />
            <Toggle on={false} />
        </div>
        <div className="flex">
            <Toggle on={false} />
            <Toggle on={false} />
            <Toggle on={true} />
            <Toggle on={false} />
        </div>
        <div className="flex">
            <Toggle on={false} />
            <Toggle on={false} />
            <Toggle on={true} />
            <Toggle on={false} />
        </div>
        </div>
        <div className="c1"></div>
    </div>
  )
}

export default Toggles