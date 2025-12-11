import express from 'express';
import { createPriceReport } from '/controllers/priceReport.js';
import { findNearby } from '/controllers/findNearby';

const router = express.Router();

router.post('/', createPriceReport);

router.post('/nearby', findNearby);

export default router;