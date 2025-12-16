import { User, userStatus} from "../entities/user.entity.js";
import bcrypt from 'bcrypt';

export interface UserRepoInterface {
    findById(id: number): Promise<User>;
    createUser(user: User): Promise<User>;
    updateStatus(id: number, status: userStatus.ACTIVE | userStatus.LOCKED): Promise<void>;
    deleteUser(id: number): Promise<void>;
}

export class UserService {
    private userRepo: UserRepoInterface;
    constructor(userRepo: UserRepoInterface) {
        this.userRepo = userRepo;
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
    async updateStatus(id: number, status: userStatus.ACTIVE | userStatus.LOCKED) {
        try {
            await this.userRepo.updateStatus(id, status);
        } catch (error) {
            throw new Error(`User with id ${id} not found`);
        }
    }

    async deleteUser(id: number) {
        return this.userRepo.deleteUser(id);
    }
}

