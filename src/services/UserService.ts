import { EntityManager } from "@mikro-orm/core";
import { UserRepository } from "../repositories/UserRepository.js";
import { StoreRepository } from "../repositories/StoreRepository.js";
import { User} from "../entities/user.entity.js";
import bcrypt from 'bcrypt';


export class UserService {
    private userRepo: UserRepository;
    private storeRepo: StoreRepository;
    constructor(em: EntityManager) {
        this.userRepo = new UserRepository(em);
        this.storeRepo = new StoreRepository(em);
    }

    async createUser(user: User): Promise<User> {
        const passwordHash = await bcrypt.hash(user.password, 10);
        user.password = passwordHash;
        return this.userRepo.createUser(user);
    }

    async findById(id: number): Promise<User> {
        const user = await this.userRepo.findById(id);
        if (!user) {
            throw new Error(`User with id ${id} not found`);
        }return user;
    }

    async deleteUser(id: number) {
        return this.userRepo.deleteUser(id);
    }
}

