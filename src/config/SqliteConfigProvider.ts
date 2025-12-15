import { defineConfig } from '@mikro-orm/sqlite';
import { TsMorphMetadataProvider } from '@mikro-orm/reflection';
import { Options } from '@mikro-orm/core';
import { DbConfigProviderInterface } from './dbConfigProviderInterface.js';
import { Migrator } from '@mikro-orm/migrations';

export class SqliteConfigProvider implements DbConfigProviderInterface {
    getConfig(): Options {
        return defineConfig({
          dbName: process.env.DB_NAME || 'db.sqlite',
          debug: true,
          entities: ['./src/entities/*.entity.ts'],
          entitiesTs: ['./src/entities/*.entity.ts'],
          extensions: [Migrator],
          metadataProvider: TsMorphMetadataProvider,
        });
    }};