-- CreateTable
CREATE TABLE "Perceptron" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "layer" INTEGER NOT NULL DEFAULT 0
);

-- CreateTable
CREATE TABLE "Knob" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "value" REAL NOT NULL DEFAULT 0.0,
    "isBias" BOOLEAN NOT NULL DEFAULT false,
    "perceptronWeightsId" INTEGER,
    "perceptronBiasId" INTEGER,
    CONSTRAINT "Knob_perceptronWeightsId_fkey" FOREIGN KEY ("perceptronWeightsId") REFERENCES "Perceptron" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Knob_perceptronBiasId_fkey" FOREIGN KEY ("perceptronBiasId") REFERENCES "Perceptron" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Switch" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "state" BOOLEAN NOT NULL DEFAULT false,
    "perceptronId" INTEGER,
    CONSTRAINT "Switch_perceptronId_fkey" FOREIGN KEY ("perceptronId") REFERENCES "Perceptron" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Knob_perceptronBiasId_key" ON "Knob"("perceptronBiasId");

-- CreateIndex
CREATE UNIQUE INDEX "Switch_perceptronId_key" ON "Switch"("perceptronId");
