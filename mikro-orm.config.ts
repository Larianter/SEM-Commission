import { defineConfig } from '@mikro-orm/sqlite';
import { PriceReport } from "./src/entities/priceReport.ts";
import { User } from "./src/entities/user.entity.ts";
import { Store } from "./src/entities/store.entity.ts";
import { Product } from "./src/entities/product.entity.ts"

export default defineConfig({
  entities: [PriceReport, User, Store, Product],
  dbName: 'mydb.sqlite'
});