import { Entity, PrimaryKey, Property, OneToMany, Collection } from '@mikro-orm/core';
import { Store } from './store.entity.js';

@Entity()
export class User {

  @PrimaryKey()
  id!: number;

  @Property()
  username!: string;

  @Property()
  password!: string;

  @Property()
  locked!: boolean;

  @Property()
  admin!: boolean;

  @OneToMany(() => Store, store => store.owner)
  stores = new Collection<Store>(this);

}