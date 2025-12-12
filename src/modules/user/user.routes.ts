import express from "express";
import { userController } from "./user.controller.js";

const Router = express.Router();

Router.post("/:storeId/products", userController.addProduct)

export default Router