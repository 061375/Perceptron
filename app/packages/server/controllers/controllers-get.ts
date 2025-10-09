// packages/server/controllers/get.ts
import type { Request, Response } from "express";
import { Get as Data } from "../repositories/repositories-get.ts";

export const Get = {
  async Switches(req: Request, res: Response) {
    try {
      const switchData = await Data.Switches();
      // return an array directly so the client can consume SwitchItem[]
      return res.json(switchData);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to load switches" });
    }
  },
  async Switch(req: Request, res: Response) {
    const Id = Number(req.params.id);
    if (Number.isNaN(Id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const sw = await Data.Switch(Id);
    if (!sw) {
      return res.status(404).json({ error: "Not found" });
    }

    // return a single switch record
    return res.json(sw);
  },
  async Knobs(req: Request, res: Response) {
    try {
      const knobData = await Data.Knobs();
      // return an array directly so the client can consume SwitchItem[]
      return res.json(knobData);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to load switches" });
    }
  },
  async Knob(req: Request, res: Response) {
    const Id = Number(req.params.id);
    if (Number.isNaN(Id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const sw = await Data.Knob(Id);
    if (!sw) {
      return res.status(404).json({ error: "Not found" });
    }

    // return a single switch record
    return res.json(sw);
  }
};
