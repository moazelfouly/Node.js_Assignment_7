import express from 'express';
import { NODE_ENV, port } from '../config/config.service.js';
import { authenticateDB } from './DB/connection.db.js';
import { collectionRouter, booksRouter, logsRouter } from './modules/index.js';

async function bootstrap() {
    const app = express();

    app.use(express.json());

    // Connect DB
    await authenticateDB();

    // Test route
    app.get('/', (req, res) => res.send('Hello World!'));

    // Modules routes
    app.use('/collection', collectionRouter);
    app.use('/books', booksRouter);
    app.use('/logs', logsRouter);

    // Catch-all 404
    app.use('*', (req, res) => {
    res.status(404).json({ message: "Invalid application routing" });
    });

    // Error handling
    app.use((error, req, res, next) => {
        const status = error.cause?.status ?? 500;
        return res.status(status).json({
            error_message: status === 500 ? 'Something went wrong' : error.message,
            stack: NODE_ENV === 'development' ? error.stack : undefined
        });
    });

    app.listen(port, () => console.log(`🚀 Server listening on port ${port}`));
}

export default bootstrap;