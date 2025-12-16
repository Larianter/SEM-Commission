import { EntityManager } from "@mikro-orm/core";
import { AdminActionLog, AdminActionType } from "../entities/AdminActionLog.entity.js";

export class AdminActionLogger {
  private em: EntityManager;

  constructor(em: EntityManager) {
    this.em = em;
  }

  /** 
   * Logs an admin action to the database
   * @param adminId - ID of the admin performing the action
   * @param actionType - Type of action performed (enum)
   * @param targetUserId - ID of the target user affected
   * @param metadata - Extra data about the action
   */

  async log(
    adminId: number,
    actionType: AdminActionType,
    targetUserId?: number,
    metadata?: Record<string, any>
  ): Promise<AdminActionLog> {
    const log = this.em.create(AdminActionLog, {
      adminId,
      actionType,
      targetUserId: targetUserId ?? null,
      metadata,
    });
    console.log(`Logging action: ${actionType} by admin ${adminId} on user ${targetUserId}`);
    try {
      await this.em.persist(log).flush();
    } catch (err) {
      console.error('Failed to log admin action', err);
    }
    return log;
 }
}
