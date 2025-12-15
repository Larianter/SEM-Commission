import { Request, Response } from "express";
import { insertPriceReport } from "../../../repositories/priceReport.js";
import { distanceKm } from "../../../services/distance.js";
import { applyReduction } from "../../../services/priceReduction.js";
import { addPriceLabels } from "../../../services/priceLabel.js";

interface CreatePriceReportBody {
  barcodeType?: string;
  gtin: string;
  price: number;
  latitude: number;
  longitude: number;
}

export async function createPriceReport(
  req: Request<{}, {}, CreatePriceReportBody>,
  res: Response
) {
  const { barcodeType, gtin, price, latitude, longitude } = req.body;

  if (
    gtin === undefined ||
    price === undefined ||
    latitude === undefined ||
    longitude === undefined
  ) {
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

  return res.status(201).json({
    id: priceReport.id,
  });
}

export async function findNearby(req: Request, res: Response) {
  const { gtin, latitude, longitude } = req.body;

  const em = req.app.locals.orm.em.fork();

  const reports = await em.find('PriceReport', { gtin });

  const results = reports
    .map(r => ({
      price: applyReduction(r),
      distanceKm: distanceKm(latitude, longitude, r.latitude, r.longitude),
      latitude: r.latitude,
      longitude: r.longitude,
    }))
    .sort((a, b) => a.price - b.price);

  res.json({ results: addPriceLabels(results) });
}
