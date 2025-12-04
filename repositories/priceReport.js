import db from '../server.js';

export function insertPriceReport(report) {
    const stmt = db.prepare(`
        INSERT INTO price_reports (barcode_type, gtin, price, latitude, longitude)
        VALUES (?, ?, ?, ?, ?)
    `);

    return stmt.run(
        report.barcodeType,
        report.gtin,
        report.price,
        report.latitude,
        report.longitude
    );
}