import { EntityManager } from "@mikro-orm/core";
import { Product } from "../entities/product.entity.js";
import { Store } from "../entities/store.entity.js";
import { ProductRepoInterface } from "../services/ProductService.js";

export class ProductRepository implements ProductRepoInterface {
    constructor(private em: EntityManager) {}

    async addProducts(store: Store, products: Product[]): Promise<Product[]> {
        const productEntities = products.map(p => this.em.create(Product, {
            gtin: p.gtin,
            productName: p.productName,
            price: p.price,
            date: p.date || new Date(),
            reduction: p.reduction ?? 0,
            store
        }));
        this.em.persist(productEntities);
        this.em.flush()

        return productEntities;
    }
    async deleteProduct(id: number): Promise<void> {
        const product = await this.em.findOneOrFail(Product, { gtin: id });
        await this.em.remove(product).flush();
    }
    async addReduction(id: number, reduction: number): Promise<void> {
        const product = await this.em.findOneOrFail(Product, { gtin: id });
        product.reduction = reduction;
        await this.em.flush();
    }
    async addGroupReduction(storeId: number, gtins: number[], reduction: number): Promise<number> {
        const affectedCount = await this.em.nativeUpdate(
            Product,
            { 
                store: storeId,
                gtin: { $in: gtins } 
            },
            { reduction:reduction }
        );
        return affectedCount;
    }
            
}