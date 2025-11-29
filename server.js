import express from 'express';
import Database from 'better-sqlite3';

const server = express();

const db = new Database('database.db', {verbose: console.log});

server.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000`)
})