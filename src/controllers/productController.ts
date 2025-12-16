import { Request, Response } from "express";
import { ProductService } from "../services/ProductService.js";


export class productController {
    constructor(private productService: ProductService) {}

    addProducts = async (req: Request, res: Response) => {
        try {
            const storeId = Number(req.params.storeId);
            const products = req.body;

            const result = await this.productService.addProducts(storeId, products);
            res.status(201).json(result);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Failed to save product" });
        }
    };
    deleteProduct = async (req: Request, res: Response) => {
        try {
            const gtin = Number(req.params.gtin);

            const result = await this.productService.deleteProduct(gtin);
            res.status(201).json(result);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Failed to delete product" });
        }
    };
    addReduction = async (req: Request, res: Response) => {
        try {
            const gtin = Number(req.params.gtin);
            const reduction = Number(req.body.reduction);

            const result = await this.productService.addReduction(gtin, reduction);
            res.status(201).json(result);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Failed to add reduction" });
        }
    };
    addGroupReduction = async (req: Request, res: Response) => {
        try {
            const storeId = Number(req.params.storeId);
            const gtin = req.body.gtin;
            const reduction = Number(req.body.reduction);

            const result = await this.productService.addGroupReduction(storeId, gtin, reduction);
            res.status(201).json(result);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Failed to add group reduction" });
        }
    };
}
