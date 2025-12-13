import { Request, Response } from "express";
import { userService } from "./user.service.js";

const addProduct = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();

        const storeId = Number(req.params.storeId);
        const products = req.body;

        const result = await userService.addProduct(em, storeId, products);
        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to save product" })
    };
};

const addStore = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();

        const userId = Number(req.params.userId);
        const store = req.body;

        const result = await userService.addStore(em, userId, store);
        res.status(201).json(result)
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to create store" })
    };
};

const registerUser = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();

        const user = req.body;

        const result = await userService.registerUser(em, user);
        res.status(201).json(result)
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to create store" })
    };
};

export const userController = { addProduct, addStore, registerUser }