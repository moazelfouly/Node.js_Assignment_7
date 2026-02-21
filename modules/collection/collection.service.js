import { db } from "../../DB/connection.db.js";

export const createBooksCollectionService = async () => {
    return await db.createCollection("books", {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["title"],
                properties: {
                    title: { bsonType: "string", minLength: 1 }
                }
            }
        }
    });
};

export const createAuthorsCollectionService = async () => {
    return await db.collection("authors").insertOne({ name: "George Orwell" });
};

export const createCappedLogsService = async () => {
    return await db.createCollection("logs", { capped: true, size: 1024 * 1024 });
};

export const createBooksIndexService = async () => {
    return await db.collection("books").createIndex({ title: 1 });
};