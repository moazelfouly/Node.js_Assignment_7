import { db } from "../../DB/connection.db.js";

export const addLogService = async (data) => db.collection("logs").insertOne(data);