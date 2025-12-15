import { EntityManager } from "@mikro-orm/core";
import { ProductRepository } from "../repositories/ProductRepository.js";
import { Product } from "../entities/product.entity.js";
import { Store } from "../entities/store.entity.js";

export class ProductService {
    private productRepo: ProductRepository;
    constructor(em: EntityManager) {
        this.productRepo = new ProductRepository(em);
    }
    async addProducts(store: Store, products: Product[]): Promise<Product[]> {
        return await this.productRepo.addProducts(store, products);
    }

    async deleteProduct(gtin: number): Promise<void> {
        return await this.productRepo.deleteProduct(gtin);
    }

    async addReduction(gtin: number, reduction: number): Promise<void> {
        return await this.productRepo.addReduction(gtin, reduction);
    }

    async addGroupReduction(storeId: number, gtin: number[], reduction: number): Promise<number> {
        return await this.productRepo.addGroupReduction(storeId, gtin, reduction);
    }
        
}