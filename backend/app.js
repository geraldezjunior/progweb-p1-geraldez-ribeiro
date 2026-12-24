import express from 'express';
import cors from 'cors';
import jogadoresRouter from './routes/jogadores.js';
import personagensRouter from './routes/personagens.js';
import { logger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import { ErroHttp } from './utils/erro.js';

const app = express();

// CORS antes das rotas: libera o front do Projeto 1 (5500) e o do Projeto 2 (Vite: 5173 e 4173).
// A origem publicada vem da variável CORS_ORIGIN (uma ou mais, separadas por vírgula).
// O navegador envia a origem sem barra no final, por isso a barra é retirada aqui.
const origensLocais = [
  'http://localhost:5500',
  'http://127.0.0.1:5500',
  'http://localhost:5173',
  'http://localhost:4173',
];
const origensPublicadas = (process.env.CORS_ORIGIN ?? '')
  .split(',')
  .map((origem) => origem.trim().replace(/\/+$/, ''))
  .filter(Boolean);
app.use(cors({ origin: [...origensLocais, ...origensPublicadas] }));
app.use(express.json());
app.use(logger);

app.use('/jogadores', jogadoresRouter);
app.use('/personagens', personagensRouter);

// Rota inexistente também sai pelo errorHandler.
app.use((req, res, next) => {
  next(new ErroHttp(404, `Rota ${req.method} ${req.originalUrl} não encontrada`));
});

app.use(errorHandler);

export default app;
