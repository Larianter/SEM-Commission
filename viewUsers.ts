import { MikroORM } from '@mikro-orm/core';
import ormConfig from './src/mikro-orm.config';
import { User } from './src/entities/user.entity';

async function main() {
  const orm = await MikroORM.init(ormConfig);
  const em = orm.em.fork();

  try {
    const users = await em.find(User, {});
    console.log('=== Users ===');
    if (users.length === 0) {
      console.log('No users found.');
    } else {
      console.table(
        users.map(user => ({
          id: user.id,
          username: user.username,
          status: user.status,
          role: user.role,
        }))
      );
    }
  } catch (err) {
    console.error('Error fetching users:', err);
  } finally {
    await orm.close(true);
  }
}

main().catch(console.error);
