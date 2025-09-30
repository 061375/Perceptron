import { PrismaClient, type Knob, type Perceptron, type Switch } from "../prisma/generated/prisma";
const prisma = new PrismaClient();

export const Get = {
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