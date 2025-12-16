import express from 'express';
import { adminController } from '../controllers/adminController.js';

const router = express.Router();

router.post('/:userId/approve', adminController.approveUser);
router.post('/:userId/reject', adminController.rejectUser);
router.post('/:userId/lock', adminController.lockUser);
router.post('/:userId/unlock', adminController.unlockUser);
router.post('/create', adminController.createAdmin);

export default router;