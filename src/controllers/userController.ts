import { Request, Response } from "express";
import { EntityManager } from "@mikro-orm/core";
import { UserService } from "../services/UserService.js";

const getService = (em: EntityManager) => new UserService(em);

const createUser = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();
        const service = getService(em);

        const user = req.body;

        const result = await service.createUser(user);
        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to create user" });
    }
}

const findById = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();
        const service = getService(em);

        const userId = Number(req.params.userId);

        const result = await service.findById(userId);
        res.status(200).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to find user" });
    }
}

const deleteUser = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();
        const service = getService(em);

        const userId = Number(req.params.userId);

        const result = await service.deleteUser(userId);
        res.status(200).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to delete user" });
    }
}
const updateStatus = async (req: Request, res: Response) => {
    try {
        const em = req.app.locals.orm.em.fork();
        const service = getService(em);

        const userId = Number(req.params.userId);
        const status = req.body.status;

        const result = await service.updateStatus(userId, status);
        res.status(200).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to update user status" });
    }
}


export const userController = { findById, deleteUser, createUser, updateStatus };