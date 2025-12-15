import 'reflect-metadata';
import fs from 'fs';
import https from 'https';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import express from 'express';
import { MikroORM } from '@mikro-orm/core';
import dotenv from 'dotenv';
import config from './mikro-orm.config.js';
import { ormMiddleware } from './middleware/ormMiddleware.js';
import Router from './routes/index.js';
import v1Router from './api/v1/index.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(express.json());

const startServer = async () => {
    
    const orm = await MikroORM.init(config);

    // debug
    console.log(orm.em);
    console.log(orm.schema);
    
    app.locals.orm = orm;
    app.use(ormMiddleware(orm));

    await orm.schema.refreshDatabase() // this nukes the db each time, not for prod
    
    app.use('/api/v1', v1Router);

    // HTTPS setup
    const key = fs.readFileSync(join(__dirname, 'cert', 'key.pem'));
    const cert = fs.readFileSync(join(__dirname, 'cert', 'cert-pem'));
    const server = https.createServer({ key, cert }, app);

    server.listen(8443, () => {
        console.log('HTTPS server running on https://localhost:8443');
    });
};

startServer().catch((err) => console.error('Failed to start server:', err));
