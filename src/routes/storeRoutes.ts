import express from "express";
import { Request, Response, NextFunction } from "express";
import { StoreController } from "../controllers/storeController.js";
import { StoreRepository } from "../repositories/StoreRepository.js";
import { StoreService } from "../services/StoreService.js";
import { UserRepository } from "../repositories/UserRepository.js";

const Router = express.Router();

Router.use((req: Request, res: Response, next: NextFunction) => {
    const em = req.app.locals.orm.em.fork();

    const storeRepo = new StoreRepository(em);
    const userRepo = new UserRepository(em);

    const storeService = new StoreService(storeRepo, userRepo);

    const storeControllerLocal = new StoreController(storeService);

    req.app.locals.storeController = storeControllerLocal;
    next();
});

Router.post('/create/:ownerId', (req, res) => req.app.locals.storeController.createStore(req, res));
Router.get('/:storeId', (req, res) => req.app.locals.storeController.findById(req, res));
Router.delete('/:storeId/delete', (req, res) => req.app.locals.storeController.deleteStore(req, res));
Router.post('/:userId/link', (req, res) => req.app.locals.storeController.linkStoreToUser(req, res));

export default Router;