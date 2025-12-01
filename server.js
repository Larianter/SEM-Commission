import express from 'express';
import priceReportRoutes from './routes/priceReport.js';

const server = express();

server.use(express.json());

server.use('/api/price-reports', priceReportRoutes);

server.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000`)
})