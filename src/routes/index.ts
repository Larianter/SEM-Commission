import express from 'express';
import PriceReport from './priceReport.js';

const Router = express.Router();

Router.use('/api', PriceReport)

export default Router;