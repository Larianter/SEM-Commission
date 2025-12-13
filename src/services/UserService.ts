import { EntityManager } from "@mikro-orm/core";
import { UserRepository } from "../repositories/UserRepository.js";
import { StoreRepository } from "../repositories/StoreRepository.js";
import { ProductRepository } from "../repositories/ProductRepository.js";
import { User, userStatus, userRole } from "../entities/user.entity.js";
import { Store } from "../entities/store.entity.js";
import { Product } from "../entities/product.entity.js";
import bcrypt from 'bcrypt';


export class UserService {
    private userRepo: UserRepository;
    private storeRepo: StoreRepository;
    private productRepo: ProductRepository;

    constructor(private em: EntityManager) {
        this.userRepo = new UserRepository(em);
        this.storeRepo = new StoreRepository(em);
        this.productRepo = new ProductRepository(em);
    }

    async registerUser(user: User): Promise<User> {
        const passwordHash = await bcrypt.hash(user.password, 10);
        user.password = passwordHash;

        user.status = userStatus.PENDING;
        user.admin = userRole.STORE;

        return this.userRepo.create(user);
    }
    async addStore(ownerId: number, store: Store) {
        const owner = await this.userRepo.findById(ownerId);
        return this.storeRepo.create(store, owner);
    }

    async addProduct(storeId: number, products: Product[]) {
        const store = await this.storeRepo.findById(storeId);
        return this.productRepo.addProducts(store, products);
    }
}