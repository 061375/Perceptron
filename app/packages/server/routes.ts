import express from 'express';
import type {Request, Response } from 'express'
import { Get } from "./controllers/controllers-get.ts";
import { Set } from "./controllers/controllers-set.ts";
const router = express.Router();

router.get('/api/get/:id/switch', Get.Switch);
router.get('/api/get/switches', Get.Switches);
router.post('/api/set/:id/switch', Set.Switch);



export default router;