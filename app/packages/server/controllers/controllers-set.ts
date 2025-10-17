import { response, type Request, type Response } from "express";
import { Set as Data } from "../repositories/repositories-set";

export const Set = {
  async Switch(req: Request, res: Response) {
    const Id = Number(req.params.id);

    if (isNaN(Id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    // state comes from request body (JSON), not params
    const { state } = req.body;
    if (typeof state !== "boolean") {
      res.status(400).json({ error: "State must be a boolean" });
      return;
    }

    await Data.Switch(Id, state);

    res.json({ id: Id, state });
  },
  async Knob(req: Request, res: Response) {
    const Id = Number(req.params.id);

    if (isNaN(Id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    // state comes from request body (JSON), not params
    const { value, isBias } = req.body;
    if (typeof value !== "number") {
      res.status(400).json({ error: "State must be a number" });
      return;
    }

    await Data.Knob(Id, value, isBias);

    res.json({ id: Id, value, isBias });
  },
};