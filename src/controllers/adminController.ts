import { Request, Response } from 'express';
import { EntityManager } from '@mikro-orm/core';
import { AdminService } from '../services/AdminService.js';

const getService = (em: EntityManager) => new AdminService(em);

const approveUser = async (req: Request, res: Response) => {
  try {
    const em = req.app.locals.orm.em.fork();
    const service = getService(em);

    const userId = Number(req.params.userId);
    const adminId = Number(req.body.adminId);

    await service.approveUser(userId, adminId);

    res.status(204).send();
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

    res.status(204).send();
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

    await service.lockUser(userId, adminId);

    res.status(204).send();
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

    await service.unlockUser(userId, adminId);

    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to unlock user' });
  }
};

const createAdmin = async (req: Request, res: Response) => {
  try {
    const em = req.app.locals.orm.em.fork();
    const service = getService(em);

    const { username, password, adminId } = req.body;

    const admin = await service.createAdmin(username, password, adminId);

    res.status(201).json(admin);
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