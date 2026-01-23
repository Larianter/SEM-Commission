import express from "express";
import { Request, Response, NextFunction } from "express";
import { userController } from "../controllers/userController.js";
import { UserRepository } from "../repositories/UserRepository.js";
import { UserService } from "../services/UserService.js";

const Router = express.Router();

Router.use((req: Request, res: Response, next: NextFunction) => {
    const em = req.app.locals.orm.em.fork();

    const userRepo = new UserRepository(em);

    const userService = new UserService(userRepo);

    const userControllerLocal = new userController(userService);

    req.app.locals.userController = userControllerLocal;
    next();
});

Router.post('/create', (req, res) => req.app.locals.userController.createUser(req, res));
Router.delete('/:userId/delete', (req, res) => req.app.locals.userController.deleteUser(req, res));
Router.get('/:userId', (req, res) => req.app.locals.userController.findById(req, res));

export default Router;