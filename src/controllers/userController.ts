import { Request, Response } from "express";
import { EntityManager } from "@mikro-orm/core";
import { UserService } from "../services/UserService.js";

const getService = (em: EntityManager) => new UserService(em);

const addProduct = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();
        const service = getService(em);

        const storeId = Number(req.params.storeId);
        const products = req.body;

        const result = await service.addProduct(storeId, products);
        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to save product" });
    }
};

const addStore = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();
        const service = getService(em);

        const userId = Number(req.params.userId);
        const store = req.body;

        const result = await service.addStore(userId, store);
        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to create store" });
    }
};

const registerUser = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();
        const service = getService(em);

        const user = req.body;

        const result = await service.registerUser(user);
        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to register user" });
    }
};

export const userController = { addProduct, addStore, registerUser };