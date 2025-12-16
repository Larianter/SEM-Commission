import { EntityManager } from "@mikro-orm/core";
import { User, userStatus } from "../entities/user.entity.js";
import { UserRepoInterface } from "../services/UserService.js";

export class UserRepository implements UserRepoInterface {
    constructor(private em: EntityManager) {}

    async findById(id: number): Promise<User> {
        return this.em.findOneOrFail(User, { id });
    }

    async createUser(userData: User): Promise<User> {
        const user = this.em.create(User, userData);
        this.em.persist(user);
        await this.em.flush();
        return user;
    }

    async updateStatus(id: number, status: userStatus.ACTIVE | userStatus.LOCKED): Promise<void> {
        const user = await this.em.findOneOrFail(User, { id })
        user.status = status;

        await this.em.flush();
    }

    async deleteUser(id: number): Promise<void> {
        const user = await this.em.findOneOrFail(User, { id })
        await this.em.remove(user).flush();
    }
  }