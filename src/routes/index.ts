import express from 'express';
import ApiV1  from '../api/v1/index.js';
import user from "./userRoutes.js";
import store from "./storeRoutes.js";
import product from "./productRoutes.js";
import admin from "./adminRoutes.js";
import { Request, Response } from 'express';

const Router = express.Router();

Router.use('/api/v1', ApiV1)
Router.use('/user', user)
//Router.use('/store', store)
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