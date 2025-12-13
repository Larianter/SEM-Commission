import express from 'express';
import { MikroORM } from '@mikro-orm/core';
import dotenv from 'dotenv';

import ormConfig from './config/mikro-orm.config.js';
import { UserRepository } from './repositories/UserRepository.js';
import { AdminActionLogger } from './services/AdminActionLogger.js'
import { AdminService, AdminService } from './services/AdminService.js';
import adminRoutes from './routes/adminRoutes.js';

dotenv.config();

const app = express();
app.use(express.json());

const startServer = async () => {
    const orm = await MikroORM.init(ormConfig);
    const em = orm.em.fork();

    const userRepository = new UserRepository(em);
    const actionLogger = new AdminActionLogger(em);
    const AdminService = new AdminService(userRepository, actionLogger);

    app.locals.AdminService = AdminService;

    app.use('/admin', adminRoutes);

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server is running on htpp://localhost:${PORT}`);
    });
};

startServer().catch((err) => console.error('Failed to start server, err'));