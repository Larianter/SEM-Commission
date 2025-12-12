import { Entity, PrimaryKey, Property } from "@mikro-orm/core";

@Entity()
export class AdminActionLog {
  @PrimaryKey()
  id;

  @Property()
  adminId;

  @Property()
  actionType;

  @Property()
  targetuserId;

  @Property({ onCreate: () => new Date () })
  timestamp;
};