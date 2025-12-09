import { defineConfig } from '@mikro-orm/sqlite';
import { PriceReport } from "./entities/priceReport.js";

export default defineConfig({
  entities: [PriceReport],
  dbName: 'mydb.sqlite'
});