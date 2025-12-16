  import { EntityManager } from '@mikro-orm/core';
  import { Store } from '../entities/store.entity.js';
  import { UserRepository } from '../repositories/UserRepository.js';
  import { StoreRepository } from '../repositories/StoreRepository.js';
  
  
  
  export class StoreService {
    private userRepo: UserRepository;
    private storeRepo: StoreRepository;

    constructor(em: EntityManager) {
      this.userRepo = new UserRepository(em);
      this.storeRepo = new StoreRepository(em);
    }
      
    async linkStoreToUser(userId: number, store: Store): Promise<void> {
        await this.storeRepo.linkStoreToUser(userId , store);
    }
    
      async createStore(ownerId: number, storeData: Store): Promise<Store> {
        const owner = await this.userRepo.findById(ownerId);
        return this.storeRepo.createStore(storeData, owner);
    }

    async findById(id: number): Promise<Store> {
        return this.storeRepo.findById(id);
    }

    async deleteStore(id: number): Promise<void> {
        return this.storeRepo.deleteStore(id);
    }
    
  }
