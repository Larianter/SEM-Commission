import bcrypt from 'bcrypt';
import { EntityManager } from '@mikro-orm/core';
import { UserRepository } from '../repositories/UserRepository.js';
import { AdminActionLogger } from './AdminActionLogger.js';
import { User } from '../entities/user.entity.js';

export class AdminService {
  private userRepo: UserRepository;
  private actionLogger: AdminActionLogger;

  constructor(private em: EntityManager) {
    this.userRepo = new UserRepository(em);
    this.actionLogger = new AdminActionLogger(em);
  }

  async approveUser(userId: number, adminId: number): Promise<void> {
    await this.userRepo.updateStatus(userId, 'active');
    await this.actionLogger.log(adminId, 'approve_user', userId);
  }

  async rejectUser(userId: number, adminId: number): Promise<void> {
    await this.userRepo.deleteUser(userId);
    await this.actionLogger.log(adminId, 'reject_user', userId);
  }

  async lockUser(userId: number, adminId: number): Promise<void> {
    await this.userRepo.updateStatus(userId, 'locked');
    await this.actionLogger.log(adminId, 'lock_user', userId);
  }

  async unlockUser(userId: number, adminId: number): Promise<void> {
    await this.userRepo.updateStatus(userId, 'active');
    await this.actionLogger.log(adminId, 'unlock_user', userId);
  }

  async createAdmin(
    username: string,
    password: string,
    adminId: number
  ): Promise<User> {
    const passwordHash = await bcrypt.hash(password, 10);

    const adminUser = new User();
    adminUser.username = username;
    adminUser.password = passwordHash;
    adminUser.admin = true;
    adminUser.locked = false;

    const createdAdmin = await this.userRepo.create(adminUser);

    await this.actionLogger.log(adminId, 'create_admin', createdAdmin.id);

    return createdAdmin;
  }
}