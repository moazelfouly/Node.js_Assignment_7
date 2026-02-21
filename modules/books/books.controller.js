import * as service from "./books.service.js";

export const addBook = async (req, res) => res.json(await service.addBookService(req.body));
export const addBooksBatch = async (req, res) => res.json(await service.addBooksBatchService(req.body));
export const updateFutureBook = async (req, res) => res.json(await service.updateFutureBookService());
export const findByTitle = async (req, res) => res.json(await service.findByTitleService(req.query.title));
export const findBetweenYears = async (req, res) => res.json(await service.findBetweenYearsService(req.query.from, req.query.to));
export const findByGenre = async (req, res) => res.json(await service.findByGenreService(req.query.genre));
export const skipLimit = async (req, res) => res.json(await service.skipLimitService());
export const yearInteger = async (req, res) => res.json(await service.yearIntegerService());
export const excludeGenres = async (req, res) => res.json(await service.excludeGenresService());
export const deleteBeforeYear = async (req, res) => res.json(await service.deleteBeforeYearService(req.query.year));
export const aggregate1 = async (req, res) => res.json(await service.aggregate1Service());
export const aggregate2 = async (req, res) => res.json(await service.aggregate2Service());
export const aggregate3 = async (req, res) => res.json(await service.aggregate3Service());
export const aggregate4 = async (req, res) => res.json(await service.aggregate4Service());