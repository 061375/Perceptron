import Light from "./light"

const LightBoard = () => {
  return (
    <div>
        <div className="flex">
            <Light on={false} />
            <Light on={true} />
            <Light on={true} />
            <Light on={true} />
        </div>
        
    </div>
  )
}

export default LightBoard