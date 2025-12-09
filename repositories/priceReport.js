import { PriceReport } from "../entities/priceReport.js";

export async function insertPriceReport(em, report) {
  const priceReport = em.create(PriceReport, report);
  await em.persistAndFlush(priceReport);
  return priceReport;
}