import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

import invoiceRoutes from './routes/invoiceRoutes.js';
import certificateRoutes from './routes/certificateRoutes.js';
import accountRoutes from './routes/accountRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

// Register API Route Mount Points
app.use('/api/invoices', invoiceRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/accounts', accountRoutes);

// Database Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/krc_admin_db';

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Engine'))
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Express.ts API engine active on port ${PORT}`);
});