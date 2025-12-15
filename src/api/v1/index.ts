import express from 'express';
import PriceReport from './routes/priceReport.routes.js';

const Router = express.Router();

Router.use('/price-reports', PriceReport);

export default Router;
