import express from "express";
import { Request, Response, NextFunction } from "express";
import { productController } from "../controllers/productController.js";
import { ProductRepository } from "../repositories/ProductRepository.js";
import { StoreRepository } from "../repositories/StoreRepository.js";
import { ProductService } from "../services/ProductService.js";

const Router = express.Router();

Router.use((req: Request, res: Response, next: NextFunction) => {
    const em = req.app.locals.orm.em.fork();

    const productRepo = new ProductRepository(em);
    const storeRepo = new StoreRepository(em);

    const productService = new ProductService(productRepo, storeRepo);

    const productControllerLocal = new productController(productService);

    req.app.locals.productController = productControllerLocal;
    next();
});

Router.post('/create/:storeId', (req, res) => req.app.locals.productController.addProducts(req, res));
Router.delete('/:gtin/delete', (req, res) => req.app.locals.productController.deleteProduct(req, res));
Router.post('/reduction/:gtin', (req, res) => req.app.locals.productController.addReduction(req, res));
Router.post('/group-reduction/:storeId', (req, res) => req.app.locals.productController.addGroupReduction(req, res));

export default Router;