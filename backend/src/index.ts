
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import contactRoutes from './routes/contactRoutes';
import { errorHandler } from './middlewares/errorHandler';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api/users', authRoutes);
app.use('/api/contacts', contactRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(` Servidor corriendo en http://localhost:${PORT}`);
});