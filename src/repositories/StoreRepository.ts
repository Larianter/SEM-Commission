import { EntityManager } from "@mikro-orm/core";
import { Store } from "../entities/store.entity.js";
import { User } from "../entities/user.entity.js";
import { StoreServiceInterface } from "../services/StoreService.js";

export class StoreRepository implements StoreServiceInterface {
    constructor(private em: EntityManager) {}

    getReference(id: number): Store {
        return this.em.getReference(Store, id);
    }

    async findById(id: number): Promise<Store> {
        return this.em.findOneOrFail(Store, { id });
    }

    async linkStoreToUser(id: number, store: Store): Promise<void> {
        const user = await this.em.findOneOrFail(User, { id });
        user.stores.add(store);
        await this.em.flush();
    }

    async createStore(owner: number, storeData: Store): Promise<Store> {
        const newStore = this.em.create(Store, {...storeData, owner});
        await this.em.persist(newStore).flush();
        return newStore;
    }

    async deleteStore(id: number): Promise<void> {
        const store = await this.em.findOneOrFail(Store, { id });
        await this.em.remove(store).flush();
    }
}