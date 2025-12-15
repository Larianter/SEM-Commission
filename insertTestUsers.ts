import { MikroORM } from '@mikro-orm/core';
import ormConfig from './src/mikro-orm.config';
import { User, userRole, userStatus } from './src/entities/user.entity';

async function main() {
  const orm = await MikroORM.init(ormConfig);
  const em = orm.em.fork();

  const users = [
    { id: 1, username: 'testadmin', password: 'adminpass', status: userStatus.ACTIVE, role: userRole.ADMIN},
    { id: 42, username: 'testuser1', password: 'pass1', status: userStatus.PENDING, role: userRole.STORE },
    { id: 43, username: 'testuser2', password: 'pass2', status: userStatus.PENDING, role: userRole.STORE },
    { id: 44, username: 'testuser3', password: 'pass3', status: userStatus.ACTIVE, role: userRole.STORE},
  ];

  for (const u of users) {
    const user = new User();
    user.id = u.id;
    user.username = u.username;
    user.password = u.password;
    user.status = u.status;
    user.role = u.role; // or userRole.ADMIN depending on your test case
    await em.persist(user);
  }

  await em.flush();
  await orm.close(true);
  console.log('Test users inserted');
}

main().catch(err => console.error(err));
