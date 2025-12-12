import { EntitySchema } from '@mikro-orm/core';

export const User = new EntitySchema({
  name: 'User',
  properties: {
    userId: { type: 'number', primary: true, autoincrement: true },

    username: { type: 'string', unique: true },
    password: { type: 'string' },

    admin: { type: 'boolean', default: false },
    locked: { type: 'boolean', default: false },

    stores: {
      kind: '1:m',
      entity: 'Store',
      mappedBy: 'user',
    },
  },
});