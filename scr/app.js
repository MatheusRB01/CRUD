import express from 'express';
import cors from 'cors';
import userRoutes from './routes/userRoutes.js';

const app = express();

app.use(express.json());
app.use(express.static('public'));
app.use(cors());
app.use('/funcionarios', userRoutes); // Prefixo /api para todas rotas

export default app;