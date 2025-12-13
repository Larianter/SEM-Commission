import { Entity, PrimaryKey, Property } from "@mikro-orm/core";

// Mitä osia tästä käytetään? userstatus on ihan hyvä heitto, mutta implementaatio?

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

  @Property({ onCreate: () => new Date () })
  createdAt;

  @Property({ onUpdate: () => new Date() })
  updatedAt;
};