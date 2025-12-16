import { Store } from '../entities/store.entity.js';
import { User } from '../entities/user.entity.js';

interface UserRepositoryInterface {
    findById(id: number): Promise<User | undefined>;
    // You may have other User-related methods here
}
  
  export interface StoreServiceInterface {
    linkStoreToUser(userId: number, store: Store): Promise<void>;
    createStore(ownerId: number, storeData: Store): Promise<Store>;
    findById(id: number): Promise<Store>;
    deleteStore(id: number): Promise<void>;
  }
  
  export class StoreService {
    private storeRepo: StoreServiceInterface;
    private userRepo: UserRepositoryInterface;

    constructor(storeRepo: StoreServiceInterface, userRepo: UserRepositoryInterface) {
      this.storeRepo = storeRepo;
      this.userRepo = userRepo;
    }
      
    async linkStoreToUser(userId: number, store: Store): Promise<void> {
        await this.storeRepo.linkStoreToUser(userId , store);
    }
    
      async createStore(ownerId: number, storeData: Store): Promise<Store> {
        const owner = await this.userRepo.findById(ownerId);
        if (!owner) {
          throw new Error(`Owner (ID ${ownerId}) not found`);
        }
        return this.storeRepo.createStore(owner.id, storeData);
    }

    async findById(id: number): Promise<Store> {
        return this.storeRepo.findById(id);
    }

    async deleteStore(id: number): Promise<void> {
        return this.storeRepo.deleteStore(id);
    }
    
  }
