import 'reflect-metadata';
import fs from 'fs';
import https from "https";
import express from 'express';
import { MikroORM } from '@mikro-orm/sqlite';
import config from './mikro-orm.config.js';
import priceReportRouter from './src/routes/priceReport.ts';
import Router from './src/routes/index.ts'

const app = express();
app.use(express.json());


const orm = await MikroORM.init(config);
app.locals.orm = orm; 

app.use('/', Router);

const key = fs.readFileSync('./cert/key.pem');
const cert = fs.readFileSync('./cert/cert.pem');

const server = https.createServer({ key, cert }, app);

server.listen(8443, () => {
    console.log('HTTPS server running on http://localhost:8443');
});