import express from 'express';
import PriceReport from './priceReport.js';
import user from "../modules/user/user.routes.js"
import { Request, Response } from 'express';

const Router = express.Router();

Router.use('/api', PriceReport)
Router.use('/user', user)
Router.get('/', (req: Request, res: Response) => {
    res.json({
        status: "ok",
        message: "Server is running",
        timestamp: new Date().toISOString()
    });
});

export default Router;