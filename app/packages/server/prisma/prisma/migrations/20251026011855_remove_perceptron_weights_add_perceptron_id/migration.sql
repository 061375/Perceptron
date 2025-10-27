/*
  Warnings:

  - You are about to drop the column `perceptronBiasId` on the `Knob` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Knob" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "value" REAL NOT NULL DEFAULT 0.0,
    "isBias" BOOLEAN NOT NULL DEFAULT false,
    "perceptronWeightsId" INTEGER,
    "perceptronId" INTEGER
);
INSERT INTO "new_Knob" ("id", "isBias", "perceptronWeightsId", "value") SELECT "id", "isBias", "perceptronWeightsId", "value" FROM "Knob";
DROP TABLE "Knob";
ALTER TABLE "new_Knob" RENAME TO "Knob";
CREATE UNIQUE INDEX "Knob_perceptronId_key" ON "Knob"("perceptronId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
