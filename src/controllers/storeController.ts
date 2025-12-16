import { Request, Response } from "express";
import { EntityManager } from "@mikro-orm/core";
import { StoreService } from "../services/StoreService.js";

const getService = (em: EntityManager) => new StoreService(em);

const linkStoreToUser = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();
        const service = getService(em);

        const userId = Number(req.params.userId);
        const store = req.body;

        const result = await service.linkStoreToUser(userId, store);
        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to create store" });
    }
};

const createStore = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();
        const service = getService(em);

        const ownerId = res.locals.user.id;
        const store = req.body;

        if (!ownerId) {
            return res.status(400).json({ message: "Owner authentication failed" });
        }

        const result = await service.createStore(ownerId, store);
        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to create store" });
    }
};

const deleteStore = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();
        const service = getService(em);

        const storeId = Number(req.params.storeId);

        const result = await service.deleteStore(storeId);
        res.status(200).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to delete store" });
    }
};

const findById = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();
        const service = getService(em);

        const storeId = Number(req.params.storeId);

        const result = await service.findById(storeId);
        res.status(200).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to find store" });
    }
}


export const userController = { linkStoreToUser, createStore, deleteStore, findById };