import { Entity, PrimaryKey, Property } from "@mikro-orm/core";

/**
 * Enum for all possible admin actions
 * Ensures only valid actions are logged
 */

export enum AdminActionType {
  APPROVE_USER = 'APPROVE_USER',
  REJECT_USER = 'REJECT_USER',
  LOCK_USER = 'LOCK_USER',
  UNLOCK_USER = 'UNLOCK_USER',
}

/**
 * Entity representing an audit log for admin actions. 
 */


@Entity()
export class AdminActionLog {
  @PrimaryKey()
  id!: number;

  /** Id of the admin performing the action */
  @Property()
  adminId!: number;

  /** Type of action performed */
  @Property()
  actionType!: AdminActionType;

  /** ID of the target user */
  @Property()
  targetUserId!: number;

  /** Metadata for extra details about the action */
  @Property({ type: 'json', nullable: true })
  metadata?: Record<string, any>;

  /** Timestamp of when the action was performed */
  @Property({ onCreate: () => new Date () })
  timestamp!: Date;
};