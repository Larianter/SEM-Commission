import { EntityManager } from "@mikro-orm/core";
import { PriceReport } from "../entities/priceReport.entity.js";

export async function insertPriceReport(
  em: EntityManager,
  data: Omit<PriceReport, 'id'>
): Promise<PriceReport> {
  const report = em.create(PriceReport, data);
  em.persist(report);
  await em.flush();
  return report;
}
