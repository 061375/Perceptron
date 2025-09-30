import { PrismaClient, type Knob } from "../prisma/generated/prisma";
const prisma = new PrismaClient();

export const Set = {
    Perceptron(
        id:number,
        layer:number = 0
    )
    {
        const data = {
            id,layer
        }
        return prisma.perceptron.upsert({
            where:{id},
            create:data,
            update:data
        })
    },
    Knob(
        id:number,
        value:number = 0,
        isBias:boolean = false
    ){
        const data = {
            id,value,isBias
        }
        return prisma.knob.upsert({
            where:{id},
            create:data,
            update:data
        })
    },
    Switch(
        id:number,
        state:boolean = false
    ){
        const data = {
            id,state
        }
        return prisma.switch.upsert({
            where:{id},
            create:data,
            update:data
        })
    }
}