import { MikroORM } from '@mikro-orm/core';
import { User, userRole, userStatus } from './src/entities/user.entity.js';
import { Store } from './src/entities/store.entity.js';
import { Product } from './src/entities/product.entity.js';
import { DbConfigProviderInterface } from './src/config/dbConfigProviderInterface.js';
import { SqliteConfigProvider } from './src/config/SqliteConfigProvider.js';

async function main() {

  const configProvider: DbConfigProviderInterface = new SqliteConfigProvider();
  const config = configProvider.getConfig();

  const orm = await MikroORM.init(config);
  
  await orm.schema.dropSchema();
  await orm.schema.createSchema();
  const em = orm.em.fork();

  // USER SEED DATA
  console.log('Inserting test users...');

  const userData = [
    { id: 1, username: 'testadmin', password: 'adminpass', status: userStatus.ACTIVE, role: userRole.ADMIN },
    { id: 2, username: 'storeuser1', password: 'pass1', status: userStatus.ACTIVE, role: userRole.STORE },
    { id: 3, username: 'storeuser2', password: 'pass2', status: userStatus.PENDING, role: userRole.STORE },
    { id: 4, username: 'storeuser3', password: 'pass3', status: userStatus.ACTIVE, role: userRole.STORE },
  ];


  const users: User[] = [];

  for (const u of userData) {
    const user = new User();
    user.id = u.id;
    user.username = u.username;
    user.password = u.password;
    user.status = u.status;
    user.role = u.role;

    em.persist(user);
    users.push(user);
  }

  // STORE SEED DATA
  console.log('Inserting test stores...');

  const storeData = [
    { id: 1, storeName: 'Tech Haven', lat: 60.4518, lon: 22.2666, ownerId: 1 },
    { id: 2, storeName: 'Book Nook', lat: 60.4600, lon: 22.2750, ownerId: 2 },
    { id: 3, storeName: 'Global Groceries', lat: 60.4550, lon: 22.2500, ownerId: 3 }
  ];

  const stores: Store[] = [];

  for (const s of storeData) {
    const store = new Store();
    store.id = s.id;
    store.storeName = s.storeName;
    store.lat = s.lat;
    store.lon = s.lon;

    store.owner = users.find(u => u.id === s.ownerId)!; 

    em.persist(store);
    stores.push(store);
  }
  
  // PRODUCT SEED DATA
  console.log('Inserting test products...');
  
  const productData = [
    
    { gtin: 900000000001, productName: 'Laptop X1', price: 1200.00, reduction: 0.15, storeId: 101 },
    { gtin: 900000000002, productName: 'Mechanical Keyboard', price: 150.00, reduction: 0.0, storeId: 101 },
    
    
    { gtin: 900000000003, productName: 'Sci-Fi Novel', price: 25.50, reduction: 0.20, storeId: 102 },
    { gtin: 900000000004, productName: 'Programming Book', price: 75.99, reduction: 0.0, storeId: 102 },
  ];

  for (const p of productData) {
    const product = new Product();
    product.gtin = p.gtin;
    product.productName = p.productName;
    product.price = p.price;
    product.reduction = p.reduction;
    product.date = new Date();
    
    
    product.store = stores.find(s => s.id === p.storeId)!; 
    
    // Persist
    em.persist(product);
  }

  // FLUSH CHANGES
  
  await em.flush();
  await orm.close(true);
  console.log('--- Seeding Complete! ---');
}

main().catch(err => console.error(err));