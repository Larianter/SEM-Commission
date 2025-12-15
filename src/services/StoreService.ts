  import { EntityManager } from '@mikro-orm/core';
  import { Store } from '../entities/store.entity.js';
  import { UserRepository } from '../repositories/UserRepository.js';
  import { StoreRepository } from '../repositories/StoreRepository.js';
  
  
  
  export class StoreService {
    private userRepo: UserRepository;
    private storeRepo: StoreRepository;

    constructor(private em: EntityManager) {
      this.userRepo = new UserRepository(em);
      this.storeRepo = new StoreRepository(em);
    }
      
    async addStore(ownerId: number, storeData: Store): Promise<Store> {
        const owner = await this.userRepo.findById(ownerId);
        return this.storeRepo.create(storeData, owner);
    }
    
    async findById(id: number): Promise<Store> {
        return this.storeRepo.findById(id);
    }

    async deleteStore(id: number): Promise<void> {
        return this.storeRepo.deleteStore(id);
    }
  }
