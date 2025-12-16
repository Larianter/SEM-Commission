import express from 'express';
import PriceReport from './priceReport.js';
import user from "./userRoutes.js";
import store from "./storeRoutes.js";
import product from "./productRoutes.js";
import admin from "./adminRoutes.js";
import { Request, Response } from 'express';

const Router = express.Router();

Router.use('/api', PriceReport)
Router.use('/user', user)
Router.use('/store', store)
Router.use('/product', product)
Router.use('/admin', admin)
Router.get('/', (req: Request, res: Response) => {
    res.json({
        status: "ok",
        message: "Server is running",
        timestamp: new Date().toISOString()
    });
});

export default Router;