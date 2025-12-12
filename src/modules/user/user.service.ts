import { EntityManager } from "@mikro-orm/core";
import { Store } from "../../entities/store.entity.js";
import { Product } from "../../entities/product.entity.js";

interface ProductInput {
    gtin: number;
    productName: string;
    price: number;
    date: Date;
    reduction?: number;
}

const addProduct = async (em: EntityManager, storeId: number, products: ProductInput[]) => {
    const store = await em.findOneOrFail(Store, {id: storeId})

    const productCache = [];

    for (const p of products) {
        let product = em.create(Product, {
            gtin: p.gtin,
            productName: p.productName,
            price: p.price,
            date: new Date(),
            reduction: p.reduction ?? 0,
            store
        });

        productCache.push(product)
    };

    em.persist(productCache);
    await em.flush();
    
    return productCache;
}

export const userService = { addProduct };