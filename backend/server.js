import app from './app.js';
import { semear } from './seed.js';

const PORT = process.env.PORT ?? 3000;

semear();

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
