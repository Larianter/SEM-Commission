import express from "express";
import { userController } from "./user.controller.js";

const Router = express.Router();

Router.post("/:storeId/products", userController.addProduct)

Router.post("/:userId/stores", userController.addStore)

Router.post("/new", userController.registerUser)

export default Router