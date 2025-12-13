import { Options } from '@mikro-orm/core';
import { SqliteDriver } from '@mikro-orm/sqlite';
import { User } from '../entities/User.js';
import { AdminActionLog } from '../entities/AdminActionLog.js';

const config = /** @type {Options<SqliteDriver>} */ ({
  entities: [User, AdminActionLog],
  dbName: 'database.sqlite',
  type: 'sqlite',
  debug: true, // Logs SQL queries for development
});

export default config;