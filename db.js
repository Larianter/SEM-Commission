import Database from 'better-sqlite3';

const db = new Database('database.db');

db.exec(`
    CREATE TABLE IF NOT EXISTS price_reports (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        barcode_type TEXT,
        gtin TEXT,
        price REAL,
        latitude REAL,
        longitude REAL,
        timestamp TEXT DEFAULT CURRENT_TIMESTAMP
    );
`);

export default db;