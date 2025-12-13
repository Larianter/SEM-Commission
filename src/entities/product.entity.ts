import { Entity, PrimaryKey, Property, ManyToOne } from '@mikro-orm/core';
import { Store } from './store.entity.js';

@Entity()
export class Product {

  @PrimaryKey()
  gtin!: number;

  @Property()
  productName!: string;
    
  @Property()
  price!: number;

  @Property()
  date!: Date;

  @Property()
  reduction!: number;

  @ManyToOne(() => Store)
  store!: Store;

}