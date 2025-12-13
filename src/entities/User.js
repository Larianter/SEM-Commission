import { Entity, PrimaryKey, Property } from "@mikro-orm/core";

export const userRole = {
  ADMIN: 'admin',
  STORE: 'store',
};

export const UserStatus = {
  PENDING: 'pending',
  ACTIVE: 'active',
  LOCKED: 'locked',
};

@Entity()
export class User {
  @PrimaryKey()
  id;

  @Property()
  email;

  @Property()
  passwordHash;

  @Property()
  role;

  @Property()
  status;

  @Property({ onCreate: () => new Date () }) // mihin tarkotukseen?
  createdAt;

  @Property({ onUpdate: () => new Date() })
  updatedAt;
};