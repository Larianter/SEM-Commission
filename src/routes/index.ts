import express from 'express';
import PriceReport from '../api/v1/routes/priceReport.routes.js';
import user from "./userRoutes.js";
import admin from "./adminRoutes.js";
import { Request, Response } from 'express';

const Router = express.Router();

Router.use('/api/v1', PriceReport)
Router.use('/user', user)
Router.use('/admin', admin)
Router.get('/', (req: Request, res: Response) => {
    res.json({
        status: "ok",
        message: "Server is running",
        timestamp: new Date().toISOString()
    });
});

export default Router;