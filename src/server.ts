import 'reflect-metadata';
import fs from 'fs';
import https from 'https';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import express from 'express';
import { MikroORM } from '@mikro-orm/core';
import dotenv from 'dotenv';
import { ormMiddleware } from './middleware/ormMiddleware.js';
import Router from './routes/index.js';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import { DbConfigProviderInterface } from './config/dbConfigProviderInterface.js';
import { SqliteConfigProvider } from './config/SqliteConfigProvider.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(express.json());

const startServer = async () => {
    const configProvider: DbConfigProviderInterface = new SqliteConfigProvider();
    const config = configProvider.getConfig();
    
    const orm = await MikroORM.init(config);
    
    app.locals.orm = orm;
    app.use(ormMiddleware(orm));
    
    app.use('/', Router);

    // HTTPS setup
    const key = fs.readFileSync(join(__dirname, 'cert', 'key.pem'));
    const cert = fs.readFileSync(join(__dirname, 'cert', 'cert.pem'));
    const server = https.createServer({ key, cert }, app);

    // Swagger setup
    const swaggerDocument = YAML.load(join(__dirname, '/docs/swagger.yaml'));
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

    app.use('/', Router);


    server.listen(8443, () => {
        console.log('HTTPS server running on https://localhost:8443');
    });
};

startServer().catch((err) => console.error('Failed to start server:', err));
