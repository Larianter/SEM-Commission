import { Request, Response } from "express";
import { userService } from "./user.service.js";
import { EntityManager } from "@mikro-orm/sqlite";

const addProduct = (em: EntityManager) => async (req: Request, res: Response) => {
    try {
        const storeId = Number(req.params.storeId);
        const products = req.body;

        const result = await userService.addProduct(em, storeId, products)
        res.status(201).json(result)
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to save product" })
    }
}

export const userController = { addProduct }