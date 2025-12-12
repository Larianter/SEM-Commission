import { EntitySchema } from '@mikro-orm/core';

export const Store = new EntitySchema({
  name: 'Store',
  properties: {
    storeId: { type: 'number', primary: true, autoincrement: true },

    storeName: { type: 'string' },

    lat: { type: 'number' },
    lon: { type: 'number' },

    user: {
      kind: 'm:1',
      entity: 'User',
      inversedBy: 'stores',
    },

    products: {
      kind: '1:m',
      entity: 'Product',
      mappedBy: 'store',
    },
  },
});