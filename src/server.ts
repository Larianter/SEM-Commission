import 'reflect-metadata';
import fs from 'fs';
import https from "https";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import express from 'express';
import Router from './routes/index.js'
import config from './mikro-orm.config.js';
import { MikroORM } from '@mikro-orm/core';
import { ormMiddleware } from "./middleware/ormMiddleware.js"

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(express.json());

const start = async () => {
    const orm = await MikroORM.init(config)

    await orm.schema.refreshDatabase()
    
    app.locals.orm = orm

    app.use(ormMiddleware(app.locals.orm))

    app.use('/', Router);

    const key = fs.readFileSync(join(__dirname, "cert", "key.pem"));
    const cert = fs.readFileSync(join(__dirname, "cert", "cert-pem"));

    const server = https.createServer({ key, cert }, app);

    server.listen(8443, () => {
        console.log('HTTPS server running on http://localhost:8443');
    });
};

start();
