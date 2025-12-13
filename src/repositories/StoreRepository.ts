import { EntityManager } from "@mikro-orm/core";
import { Store } from "../entities/store.entity.js";
import { User } from "../entities/user.entity.js";

export class StoreRepository {
    constructor(private em: EntityManager) {}

    async findById(id: number): Promise<Store> {
        return this.em.findOneOrFail(Store, { id });
    }

    async create(storeData: Store, owner: User): Promise<Store> {
        const store = this.em.create(Store, { ...storeData, owner, products: [] });
        this.em.persist(store);
        await this.em.flush();
        return store;
    }
}