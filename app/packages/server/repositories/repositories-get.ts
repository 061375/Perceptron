import { PrismaClient, type Knob, type Perceptron, type Switch } from "../prisma/generated/prisma";
const prisma = new PrismaClient();

export const Get = {
    async Perceptron(id:number)
    {
        return prisma.perceptron.findUnique({
            where: {id: id}
        })
    },
    async Knob(id:number)
    {
        return prisma.knob.findUnique({
            where: {id: id}
        })
    },
    async Switch(id:number)
    {
        return prisma.switch.findUnique({
            where: {id: id}
        })
    },
    async Perceptrons(): Promise<Perceptron[]> {
        return  prisma.perceptron.findMany();
    },
    async Knobs(): Promise<Knob[]> {
        return  prisma.knob.findMany();
    },
    async Switches(): Promise<Switch[]> {
        return  prisma.switch.findMany();
    }
}