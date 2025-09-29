import Light from "./light"

const LightBoard = () => {
  return (
    <div id="light-board">
        <div className="flex">
            <Light on={false} />
            <Light on={true} />
            <Light on={true} />
            <Light on={true} />
        </div>
        <div className="flex">
            <Light on={false} />
            <Light on={false} />
            <Light on={true} />
            <Light on={false} />
        </div>
        <div className="flex">
            <Light on={false} />
            <Light on={false} />
            <Light on={true} />
            <Light on={false} />
        </div>
        <div className="flex">
            <Light on={false} />
            <Light on={false} />
            <Light on={true} />
            <Light on={false} />
        </div>
    </div>
  )
}

export default LightBoard