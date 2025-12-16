import { Request, Response } from "express";
//import { EntityManager } from "@mikro-orm/core";
import { StoreService } from "../services/StoreService.js";

//const getService = (em: EntityManager) => new StoreService(em);

export class StoreController {
    constructor(private storeService: StoreService) {}

    linkStoreToUser = async (req: Request, res: Response) => {
        try {
            const userId = Number(req.params.userId);
            const store = req.body;

            const result = await this.storeService.linkStoreToUser(userId, store);
            res.status(201).json(result);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Failed to create store" });
        }
    };


    createStore = async (req: Request, res: Response) => {
        try {
            const ownerId = req.params.ownerId;
            const store = req.body;

            const result = await this.storeService.createStore(Number(ownerId), store);
            res.status(201).json(result);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Failed to create store" });
        }
    };

    deleteStore = async (req: Request, res: Response) => {
        try {
            const storeId = Number(req.params.storeId);

            const result = await this.storeService.deleteStore(storeId);
            res.status(200).json(result);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Failed to delete store" });
        }
    };

    findById = async (req: Request, res: Response) => {
        try {
            const storeId = Number(req.params.storeId);

            const result = await this.storeService.findById(storeId);
            res.status(200).json(result);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Failed to find store" });
        }
    };
}
