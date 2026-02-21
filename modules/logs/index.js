import { Router } from "express";
import { addLog } from "./logs.controller.js";

const router = Router();

router.post("/", addLog);

export default router;