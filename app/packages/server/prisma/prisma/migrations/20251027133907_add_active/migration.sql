-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Knob" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "value" REAL NOT NULL DEFAULT 0.0,
    "isBias" BOOLEAN NOT NULL DEFAULT false,
    "perceptronId" INTEGER,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    CONSTRAINT "Knob_perceptronId_fkey" FOREIGN KEY ("perceptronId") REFERENCES "Perceptron" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Knob" ("id", "isBias", "perceptronId", "value") SELECT "id", "isBias", "perceptronId", "value" FROM "Knob";
DROP TABLE "Knob";
ALTER TABLE "new_Knob" RENAME TO "Knob";
CREATE UNIQUE INDEX "Knob_perceptronId_key" ON "Knob"("perceptronId");
CREATE TABLE "new_Switch" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "state" BOOLEAN NOT NULL DEFAULT false,
    "perceptronId" INTEGER,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    CONSTRAINT "Switch_perceptronId_fkey" FOREIGN KEY ("perceptronId") REFERENCES "Perceptron" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Switch" ("id", "perceptronId", "state") SELECT "id", "perceptronId", "state" FROM "Switch";
DROP TABLE "Switch";
ALTER TABLE "new_Switch" RENAME TO "Switch";
CREATE UNIQUE INDEX "Switch_perceptronId_key" ON "Switch"("perceptronId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
