import express from 'express';
import priceReportRoutes from './routes/priceReport.routes.js';

const Router = express.Router();
Router.use('/price-reports', priceReportRoutes);

export default Router;
