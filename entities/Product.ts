import { EntitySchema } from '@mikro-orm/core';

export const Product = new EntitySchema({
  name: 'Product',
  properties: {
    productId: { type: 'number', primary: true, autoincrement: true },

    productName: { type: 'string' },

    barcodeType: { type: 'string' },
    gtin: { type: 'string' },

    created: { type: 'date', defaultRaw: 'CURRENT_TIMESTAMP' },

    store: {
      kind: 'm:1',
      entity: 'Store',
      inversedBy: 'products',
    },

    priceReports: {
      kind: '1:m',
      entity: 'PriceReport',
      mappedBy: 'product',
    },

    discounts: {
      kind: '1:m',
      entity: 'Discount',
      mappedBy: 'product',
    },
  },
});