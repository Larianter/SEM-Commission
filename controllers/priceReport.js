import { insertPriceReport } from '/repositories/priceReport.js';


export async function createPriceReport(req, res) {
  const { barcodeType, gtin, price, latitude, longitude } = req.body;

  if (!gtin || !price || !latitude || !longitude) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const em = req.app.locals.orm.em.fork();
  const priceReport = await insertPriceReport(em, {
    barcodeType,
    gtin,
    price,
    latitude,
    longitude,
  });

  res.json({
    success: true,
    id: priceReport.id,
  });
};