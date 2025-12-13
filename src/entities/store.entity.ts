import { Entity, PrimaryKey, Property, OneToMany, ManyToOne, Collection } from '@mikro-orm/core';
import { User } from './user.entity.js';
import { Product } from './product.entity.js';

export interface storeInput {
  id: number;
  storeName: string;
  lat: number;
  lon: number;
  owner: number;
  products: number[];
}

@Entity()
export class Store {

  @PrimaryKey()
  id!: number;

  @Property()
  storeName!: string;

  @Property()
  lat!: number;

  @Property()
  lon!: number;

  @ManyToOne(() => User)
  owner!: User;

  @OneToMany(() => Product, product => product.store)
  products = new Collection<Product>(this);
  
}