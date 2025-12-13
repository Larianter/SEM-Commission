import { SqliteDriver } from '@mikro-orm/sqlite';
import { defineConfig } from '@mikro-orm/sqlite';
import { TsMorphMetadataProvider } from '@mikro-orm/reflection';
import { User } from './entities/user.entity.js';
import { Store } from './entities/store.entity.js';
import { Product } from './entities/product.entity.js';

export default defineConfig({
  dbName: 'db.sqlite',
  driver: SqliteDriver,
  debug: true,
  entities: [User, Store, Product],
  entitiesTs: [User, Store, Product],
  migrations: {
    path: './src/migrations',
    pathTs: './src/migrations',
    glob: '!(*.d).{ts,js}',
  },
  metadataProvider: TsMorphMetadataProvider,
  allowGlobalContext: true,
});