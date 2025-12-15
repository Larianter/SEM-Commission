import { Request, Response } from "express";
import { EntityManager } from "@mikro-orm/core";
import { ProductService } from "../services/ProductService.js";
import { Store } from "../entities/store.entity.js";

const getService = (em: EntityManager) => new ProductService(em);

const addProducts = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();
        const service = getService(em);

        const storeId = Number(req.params.storeId);
        const products = req.body;

        const storeReference = em.getReference(Store, storeId);
        const result = await service.addProducts(storeReference, products);
        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to save product" });
    }
};
const deleteProduct = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();
        const service = getService(em);

        const gtin = Number(req.params.gtin);

        const result = await service.deleteProduct(gtin);
        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to delete product" });
    }
};
const addReduction = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();
        const service = getService(em);

        const gtin = Number(req.params.gtin);
        const reduction = Number(req.body.reduction);

        const result = await service.addReduction(gtin, reduction);
        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to add reduction" });
    }
};
const addGroupReduction = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();
        const service = getService(em);

        const storeId = Number(req.params.storeId);
        const gtin = req.body.gtin;
        const reduction = Number(req.body.reduction);

        const result = await service.addGroupReduction(storeId, gtin, reduction);
        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to add group reduction" });
    }
}

export const productController = { addProducts, deleteProduct, addReduction,addGroupReduction };