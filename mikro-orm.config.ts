import { defineConfig } from '@mikro-orm/sqlite';
import { PriceReport } from "./entities/priceReport.js";
import { Product } from "./entities/Product.js";
import { Store } from "./entities/Store.js";
import { User } from "./entities/User.js";

export default defineConfig({
  entities: [PriceReport, Product, Store, User],
  dbName: 'mydb.sqlite'
});