import dotenv from 'dotenv';
dotenv.config();
if (!process.env.NEBIUS_API_KEY) {
  console.error('Error: NEBIUS_API_KEY is not set in .env');
  process.exit(1);
}

import express from 'express';
import mongoose from 'mongoose';
import router from './routes/index.js';
import { errorHandler } from './middleware/error.js';

const app = express();
const port = process.env.PORT;
const portNumber = Number(port);
const mongoUri = process.env.MONGO_URI;

if (
  !port ||
  !Number.isInteger(portNumber) ||
  portNumber < 0 ||
  portNumber > 65535 ||
  !mongoUri
) {
  throw new Error('PORT and MONGO_URI must be set to valid values');
}

app.use(express.json());

mongoose
  .connect(mongoUri)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error', err));

app.get('/health', (_, res) => {
  res.json({
    status: 'ok',
    port: port,
    mongoUri: mongoUri,
  });
});

app.use(router);
app.use(errorHandler);

app.listen(portNumber, () => {
  console.log(`Server running on port ${port}`);
});
