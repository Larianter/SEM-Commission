import { Entity, PrimaryKey, Property } from "@mikro-orm/core";

@Entity()
export class AdminActionLog {
  @PrimaryKey()
  id!: number;

  @Property()
  adminId!: number;

  @Property()
  actionType!: string;

  @Property()
  targetUserId!: number;

  @Property({ onCreate: () => new Date () })
  timestamp!: Date;
};