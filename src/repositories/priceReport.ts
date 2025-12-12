import { EntityManager } from "@mikro-orm/core";
import { PriceReport } from "../entities/priceReport.js";

export async function insertPriceReport(
  em: EntityManager,
  report: Partial<typeof PriceReport>
): Promise<typeof PriceReport> {
  const priceReport = em.create(PriceReport, report);
  await em.persistAndFlush(priceReport);
  return priceReport;
}