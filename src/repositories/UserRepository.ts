import { EntityManager } from "@mikro-orm/core";
import { User } from "../entities/user.entity.js";

export class UserRepository {
    constructor(private em: EntityManager) {}

    async findById(id: number): Promise<User> {
        return this.em.findOneOrFail(User, { id });
    }

    async create(userData: User): Promise<User> {
        const user = this.em.create(User, userData);
        this.em.persist(user);
        await this.em.flush();
        return user;
    }
  }