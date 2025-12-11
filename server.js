import 'reflect-metadata';
import express from 'express';
import { MikroORM } from '@mikro-orm/sqlite';
import config from './mikro-orm.config.js';
import priceReportRouter from './routes/priceReport.js';

const app = express();
app.use(express.json());


const orm = await MikroORM.init(config);
app.locals.orm = orm; 

app.use('/price-reports', priceReportRouter,);

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});