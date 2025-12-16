import { User, userRole, userStatus } from '../entities/user.entity.js';
import { EntityManager } from '@mikro-orm/core';
import { UserRepository } from '../repositories/UserRepository.js';
import { AdminActionLogger } from './AdminActionLogger.js';
import { AdminActionType } from '../entities/AdminActionLog.entity.js';
import bcrypt from "bcrypt";

export class AdminService {
  private userRepo: UserRepository;
  private actionLogger: AdminActionLogger;

  constructor(private em: EntityManager) {
    this.userRepo = new UserRepository(em);
    this.actionLogger = new AdminActionLogger(em);
  }

  /**
   * Approve a user
   */
  async approveUser(userId: number, adminId: number): Promise<User> {
    await this.userRepo.updateStatus(userId, userStatus.ACTIVE);
    const user = await this.userRepo.findById(userId);

    await this.actionLogger.log(adminId, AdminActionType.APPROVE_USER, user.id);
    return user;
  }

  /**
   * Reject a user (delete)
   */
  async rejectUser(userId: number, adminId: number): Promise<User> {
    const user = await this.userRepo.findById(userId);
    await this.userRepo.deleteUser(userId);

    await this.actionLogger.log(adminId, AdminActionType.REJECT_USER, user.id);
    return user;
  }

  /**
   * Lock a user account
   */
  async lockUser(userId: number, adminId: number): Promise<User> {
    await this.userRepo.updateStatus(userId, userStatus.LOCKED);
    const user = await this.userRepo.findById(userId);

    await this.actionLogger.log(adminId, AdminActionType.LOCK_USER, user.id);
    return user;
  }

  /**
   * Unlock a user account
   */
  async unlockUser(userId: number, adminId: number): Promise<User> {
    await this.userRepo.updateStatus(userId, userStatus.ACTIVE);
    const user = await this.userRepo.findById(userId);

    await this.actionLogger.log(adminId, AdminActionType.UNLOCK_USER, user.id);
    return user;
  }

  /**
   * Create a new backend administrator
   */
  async createAdmin(username: string, password: string, creatorAdminId: number): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 12);

    const admin = await this.userRepo.createUser({
      username,
      password: hashedPassword,
      status: userStatus.ACTIVE,
      role: userRole.ADMIN,
    } as User);

    await this.actionLogger.log(creatorAdminId, AdminActionType.CREATE_ADMIN, admin.id);
    return admin;
  }
}
