import { Entity, PrimaryKey, Property, OneToMany, Collection, Enum } from '@mikro-orm/core';
import { Store } from './store.entity.js';

export enum userStatus {
  PENDING = 'pending',
  ACTIVE = 'active',
  LOCKED = 'locked',
};

export enum userRole {
  ADMIN = 'admin',
  STORE = 'store'
}

@Entity()
export class User {

  @PrimaryKey()
  id!: number;

  @Property()
  username!: string;

  @Property()
  password!: string;

  @Enum(() => userStatus)
  status!: userStatus;

  @Enum(() => userRole)
  admin!: userRole;

  @OneToMany(() => Store, store => store.owner)
  stores = new Collection<Store>(this);

}