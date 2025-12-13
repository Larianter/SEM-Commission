import express from 'express';
import { createPriceReport } from '../controllers/priceReport.js';

const Router = express.Router();

Router.post('/', createPriceReport);

export default Router;