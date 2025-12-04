import { insertPriceReport } from '../repositories/priceReport.js';

export function createPriceReport(req, res) {

    console.log("Data:", req.body);

    const { barcodeType, gtin, price, latitude, longitude } = req.body;

    if (!gtin || !price || !latitude || !longitude) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    const result = insertPriceReport({
        barcodeType,
        gtin,
        price,
        latitude,
        longitude
    });

    res.json({
        success: true,
        id: result.lastInsertRowid
    });
}