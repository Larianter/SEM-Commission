import { DbConfigProviderInterface } from './config/dbConfigProviderInterface.js';
import { SqliteConfigProvider } from './config/SqliteConfigProvider.js';

const configProvider: DbConfigProviderInterface = new SqliteConfigProvider();

export default configProvider.getConfig();