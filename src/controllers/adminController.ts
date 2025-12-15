import { Request, Response } from 'express';
import { EntityManager } from '@mikro-orm/core';
import { AdminService } from '../services/AdminService.js';
import { userStatus } from '../entities/user.entity';

const getService = (em: EntityManager) => new AdminService(em);

const approveUser = async (req: Request, res: Response) => {
  try {
    const em = req.app.locals.orm.em.fork();
    const service = getService(em);

    const userId = Number(req.params.userId);
    const adminId = Number(req.body.adminId);

    const user = await service.approveUser(userId, adminId);

    res.status(201).json({
      id: user.id,
      username: user.username,
      status: user.status,
      role: user.role,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to approve user' });
  }
};

const rejectUser = async (req: Request, res: Response) => {
  try {
    const em = req.app.locals.orm.em.fork();
    const service = getService(em);

    const userId = Number(req.params.userId);
    const adminId = Number(req.body.adminId);

    await service.rejectUser(userId, adminId);

    res.status(201).json({ message: `User ${userId} deleted successfully` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to reject user' });
  }
};

const lockUser = async (req: Request, res: Response) => {
  try {
    const em = req.app.locals.orm.em.fork();
    const service = getService(em);

    const userId = Number(req.params.userId);
    const adminId = Number(req.body.adminId);

    const user = await service.lockUser(userId, adminId);

    res.status(201).json({
      id: user.id,
      username: user.username,
      status: user.status,
      role: user.role,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to lock user' });
  }
};

const unlockUser = async (req: Request, res: Response) => {
  try {
    const em = req.app.locals.orm.em.fork();
    const service = getService(em);

    const userId = Number(req.params.userId);
    const adminId = Number(req.body.adminId);

    const user = await service.unlockUser(userId, adminId);

    res.status(201).json({
      id: user.id,
      username: user.username,
      status: user.status,
      role: user.role,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to unlock user' });
  }
};

// Create a new backend administrator
const createAdmin = async (req: Request, res: Response) => {
  try {
    const em = req.app.locals.orm.em.fork();
    const service = getService(em);

    const { username, password, creatorAdminId } = req.body;

    if (!username || !password || !creatorAdminId) {
      return res.status(400).json({ message: 'Missing parameters' });
    }

    const admin = await service.createAdmin(username, password, Number(creatorAdminId));

    res.status(201).json({
      id: admin.id,
      username: admin.username,
      status: admin.status,
      role: admin.role,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to create admin' });
  }
};

export const adminController = {
  approveUser,
  rejectUser,
  lockUser,
  unlockUser,
  createAdmin,
};
