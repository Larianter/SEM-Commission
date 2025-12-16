import { Request, Response } from "express";
//import { EntityManager } from "@mikro-orm/core";
import { UserService } from "../services/UserService.js";

//const getService = (em: EntityManager) => new UserService(em);

export class userController {
    constructor(private userService: UserService) {}

    createUser = async (req: Request, res: Response) => {
        try {
            const user = req.body;

            const result = await this.userService.createUser(user);
            res.status(201).json(result);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Failed to create user" });
        }
    }

    findById = async (req: Request, res: Response) => {
        try {
            const userId = Number(req.params.userId);

            const result = await this.userService.findById(userId);
            res.status(200).json(result);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Failed to find user" });
        }
    }

    deleteUser = async (req: Request, res: Response) => {
        try {
            const userId = Number(req.params.userId);

            const result = await this.userService.deleteUser(userId);
            res.status(200).json(result);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Failed to delete user" });
        }
    }
    updateStatus = async (req: Request, res: Response) => {
        try {
            const userId = Number(req.params.userId);
            const status = req.body.status;

            const result = await this.userService.updateStatus(userId, status);
            res.status(200).json(result);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Failed to update user status" });
        }
    }
}


