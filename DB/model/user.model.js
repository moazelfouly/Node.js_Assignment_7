import { db } from "../connection.db.js";

export const UserModel = await db.createCollection("books");
