import { EntityManager } from "@mikro-orm/core";
import { Product } from "../entities/product.entity.js";
import { Store } from "../entities/store.entity.js";

export class ProductRepository {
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
}