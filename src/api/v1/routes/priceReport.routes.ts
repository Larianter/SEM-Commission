import express from 'express';
import { createPriceReport, findNearby } from '../controllers/priceReport.controller.js';

const Router = express.Router();

Router.post('/', createPriceReport);
Router.post('/compare', findNearby);

export default Router;