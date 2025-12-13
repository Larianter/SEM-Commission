import { EntitySchema } from '@mikro-orm/core';

export const PriceReport = new EntitySchema({
  name: 'PriceReport',
  properties: {
    id: { type: 'number', primary: true, autoincrement: true },
    barcodeType: { type: 'string' },
    gtin: { type: 'string' },
    price: { type: 'number' },
    latitude: { type: 'number' },
    longitude: { type: 'number' },
  },
});