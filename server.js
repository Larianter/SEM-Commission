import express from 'express';
import Database from 'better-sqlite3';
import priceReportRoutes from './routes/priceReport.js';

const server = express();

server.use(express.json());

const db = new Database('database.db', {verbose: console.log});

server.use('/api/price-reports', priceReportRoutes);

server.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000`)
})

export default db;