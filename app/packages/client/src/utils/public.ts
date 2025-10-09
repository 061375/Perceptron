let KnobId:number = 0;
let PerceptronId:number = 0;
let SwitchId:number = 0;

export const Get = {
    KnobId() : number {
        return ++KnobId;
    },
    PerceptronId() : number {
        return ++PerceptronId;
    },
    SwitchId() : number {
        return ++SwitchId;
    }
}