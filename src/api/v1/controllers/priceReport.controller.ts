import { Request, Response } from "express";
import { EntityManager } from "@mikro-orm/core";
import { insertPriceReport } from "../../../repositories/priceReportRepository.js";
import { distanceKm } from "../../../services/distance.js";
import { applyReduction } from "../../../services/priceReduction.js";
import { addPriceLabels } from "../../../services/priceLabel.js";
import { CreatePriceReportBody, CreatePriceReportResponse, FindNearbyRequest, FindNearbyResponse,NearbyPriceResult} from "../dto/priceReport.js";
import { Product } from "../../../entities/product.entity.js";


export async function createPriceReport(
  req: Request<{}, {}, CreatePriceReportBody>,
  res: Response<CreatePriceReportResponse>
) {

  console.log(req.body)
  const { barcodeType, gtin, price, latitude, longitude } = req.body;

  if (!barcodeType || !gtin || price === undefined || latitude === undefined || longitude === undefined) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const em: EntityManager = req.app.locals.orm.em.fork();

  const priceReport = await insertPriceReport(em, {
    barcodeType,
    gtin,
    price,
    latitude,
    longitude,
  });

  return res.status(201).json({ id: priceReport.id });
}

export async function findNearby(
  req: Request<{}, {}, FindNearbyRequest>,
  res: Response<FindNearbyResponse>
) {
  const { gtin, price, latitude, longitude, radiusKm} = req.body;

  const em: EntityManager = req.app.locals.orm.em.fork();

  const products = await em.find(Product, {gtin}, {populate: ['store']});

  const results: NearbyPriceResult[] = products
    .map((p) => ({
      price: applyReduction(p),
      store: p.store.storeName,
      distanceKm: distanceKm(latitude, longitude, p.store.lat, p.store.lon),
      differenceFromUser:price ? applyReduction(p) - price : undefined
    }))
    .filter(s => s.distanceKm <= radiusKm)
    .sort((a, b) => a.price - b.price);


  
  const labeled = addPriceLabels(results);

  return res.json({ results: labeled });
}