import { User, userRole, userStatus } from '../entities/user.entity';
import { EntityManager } from '@mikro-orm/core';
import { UserRepository } from '../repositories/UserRepository';
import { AdminActionLogger } from './AdminActionLogger';
import { AdminActionType } from './AdminActionType';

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
  async approveUser(userId: number, adminId: number): Promise<void> {
    await this.userRepo.updateStatus(userId, userStatus.ACTIVE);
    await this.actionLogger.log(adminId, AdminActionType.APPROVE_USER, userId);
  }

  /**
   * Reject a user (delete)
   */
  async rejectUser(userId: number, adminId: number): Promise<void> {
    await this.userRepo.deleteUser(userId);
    await this.actionLogger.log(adminId, AdminActionType.REJECT_USER, userId);
  }

  /**
   * Lock a user account
   */
  async lockUser(userId: number, adminId: number): Promise<void> {
    await this.userRepo.updateStatus(userId, userStatus.LOCKED);
    await this.actionLogger.log(adminId, AdminActionType.LOCK_USER, userId);
  }

  /**
   * Unlock a user account
   */
  async unlockUser(userId: number, adminId: number): Promise<void> {
    await this.userRepo.updateStatus(userId, userStatus.ACTIVE);
    await this.actionLogger.log(adminId, AdminActionType.UNLOCK_USER, userId);
  }

  /**
   * Create a new backend administrator
   */
  async createAdmin(username: string, password: string, creatorAdminId: number): Promise<User> {
    const admin = new User();
    admin.username = username;
    admin.password = password;
    admin.status = userStatus.ACTIVE;
    admin.role = userRole.ADMIN;

    // Use EntityManager to persist new admin
    await this.em.persist(admin).flush();

    // Log the creation of a new admin
    await this.actionLogger.log(creatorAdminId, AdminActionType.CREATE_ADMIN, admin.id);

    return admin;
  }
}
