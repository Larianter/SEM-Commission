import { Entity, PrimaryKey, Property } from '@mikro-orm/core';

@Entity()
export class PriceReport {

  @PrimaryKey()
  id!: number;

  @Property()
  barcodeType!: string;

  @Property()
  gtin!: string;

  @Property()
  price!: number;

  @Property()
  latitude!: number;

  @Property()
  longitude!: number;

  @Property({ nullable: true })
  reductionPercentage?: number;
}