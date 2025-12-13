import { EntityManager } from "@mikro-orm/core";
import { Store } from "../../entities/store.entity.js";
import { Product } from "../../entities/product.entity.js";
import { storeInput } from "../../entities/store.entity.js";
import { User, userInput } from "../../entities/user.entity.js";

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
};

const addStore = async (em: EntityManager, owner: number, store: storeInput) => {
    const storeUser = await em.findOneOrFail(User, {id: owner})

    let newStore = em.create(Store, {
        storeName: store.storeName,
        lat: store.lat,
        lon: store.lon,
        owner: storeUser,
        products: []
    });

    em.persist(newStore);
    await em.flush();
};

const registerUser = async (em: EntityManager, user: userInput) => {

    let newUser = em.create(User, {
        username: user.username,
        password: user.password,
        locked: user.locked,
        admin: user.admin
    })

    em.persist(newUser);
    await em.flush();
};


export const userService = { addProduct, addStore, registerUser };
