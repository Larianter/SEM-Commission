import express from 'express';
import { createPriceReport } from '../controllers/priceReport.js';

const router = express.Router();

router.post('/', createPriceReport);

export default router;