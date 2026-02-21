import { db } from "../../DB/connection.db.js";

export const addBookService = async (data) => db.collection("books").insertOne(data);
export const addBooksBatchService = async (data) => db.collection("books").insertMany(data);
export const updateFutureBookService = async () =>
    db.collection("books").updateOne({ title: "Future" }, { $set: { year: 2022 } });

export const findByTitleService = async (title) =>
    db.collection("books").findOne({ title });

export const findBetweenYearsService = async (from, to) =>
    db.collection("books").find({ year: { $gte: +from, $lte: +to } }).toArray();

export const findByGenreService = async (genre) =>
    db.collection("books").find({ genres: genre }).toArray();

export const skipLimitService = async () =>
    db.collection("books").find().sort({ year: -1 }).skip(2).limit(3).toArray();

export const yearIntegerService = async () =>
    db.collection("books").find({ year: { $type: "int" } }).toArray();

export const excludeGenresService = async () =>
    db.collection("books").find({ genres: { $nin: ["Horror", "Science Fiction"] } }).toArray();

export const deleteBeforeYearService = async (year) =>
    db.collection("books").deleteMany({ year: { $lt: +year } });

export const aggregate1Service = async () =>
    db.collection("books").aggregate([
        { $match: { year: { $gt: 2000 } } },
        { $sort: { year: -1 } }
    ]).toArray();

export const aggregate2Service = async () =>
    db.collection("books").aggregate([
        { $match: { year: { $gt: 2000 } } },
        { $project: { _id: 0, title: 1, author: 1, year: 1 } }
    ]).toArray();

export const aggregate3Service = async () =>
    db.collection("books").aggregate([{ $unwind: "$genres" }]).toArray();

export const aggregate4Service = async () =>
    db.collection("books").aggregate([
        { $lookup: { from: "logs", localField: "title", foreignField: "bookTitle", as: "logs" } }
    ]).toArray();