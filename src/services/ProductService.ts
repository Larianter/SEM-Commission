import { ProductRepository } from "../repositories/ProductRepository.js";
import { Product } from "../entities/product.entity.js";
import { Store } from "../entities/store.entity.js";
import { StoreRepository } from "../repositories/StoreRepository.js";


export interface ProductRepoInterface {
    addProducts(store: Store, products: Product[]): Promise<Product[]>;
    deleteProduct(gtin: number): Promise<void>;
    addReduction(gtin: number, reduction: number): Promise<void>;
    addGroupReduction(storeId: number, gtin: number[], reduction: number): Promise<number>;
}
export class ProductService {
    constructor( 
        private productRepo: ProductRepository,
        private storeRepo: StoreRepository
    )
    {
        this.productRepo = productRepo;
    }
    async addProducts(storeId: number, products: any) {
        const storeReference: Store = this.storeRepo.getReference(storeId);
        return this.productRepo.addProducts(storeReference, products);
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