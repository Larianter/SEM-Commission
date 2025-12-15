import { MikroORM } from '@mikro-orm/core';
import ormConfig from './src/mikro-orm.config';
import { AdminActionLog } from './src/entities/AdminActionLog.entity';

async function main() {
  const orm = await MikroORM.init(ormConfig);
  const em = orm.em.fork();

  try {
    const logs = await em.find(AdminActionLog, {});
    console.log('=== Admin Action Logs ===');
    if (logs.length === 0) {
      console.log('No logs found.');
    } else {
      console.table(
        logs.map(log => ({
          id: log.id,
          adminId: log.adminId,
          actionType: log.actionType,
          targetUserId: log.targetUserId,
          timestamp: log.timestamp.toISOString(), // readable format
        }))
      );
    }
  } catch (err) {
    console.error('Error fetching logs:', err);
  } finally {
    await orm.close(true);
  }
}

main().catch(console.error);
