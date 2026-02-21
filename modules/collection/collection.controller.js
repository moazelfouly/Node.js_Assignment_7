import * as service from "./collection.service.js";

export const createBooksCollection = async (req, res) => {
    const result = await service.createBooksCollectionService();
    res.json({ message: "Books collection created", result });
};

export const createAuthorsCollection = async (req, res) => {
    const result = await service.createAuthorsCollectionService();
    res.json({ message: "Authors collection created", result });
};

export const createCappedLogs = async (req, res) => {
    const result = await service.createCappedLogsService();
    res.json({ message: "Capped logs collection created", result });
};

export const createBooksIndex = async (req, res) => {
    const result = await service.createBooksIndexService();
    res.json({ message: "Index created", result });
};