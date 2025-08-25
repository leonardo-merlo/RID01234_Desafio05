import express from 'express';
import cors from 'cors';
import 'express-async-errors';
import { livrosRoutes } from '../../modules/livros/routes';


const app = express();
const PORT = 3333;

app.use(cors());
app.use(express.json());
app.use('/livros', livrosRoutes);

app.get('/health', (req, res) => {
  res.json({ message: "Hello dev, I'm alive!" });
});

app.listen(PORT, () => {
  console.log(`🏆 Servidor rodando na porta ${PORT}`);
});
