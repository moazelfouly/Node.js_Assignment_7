import { addLogService } from "./logs.service.js";

export const addLog = async (req, res) => res.json(await addLogService(req.body));