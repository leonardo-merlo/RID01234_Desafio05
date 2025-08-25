import { Router } from 'express';
import { LivroController } from './controller';

export const livrosRoutes = Router();

livrosRoutes.get('/', LivroController.listar);
livrosRoutes.get('/:id', LivroController.buscarPorId);
livrosRoutes.post('/', LivroController.criar);
livrosRoutes.put('/:id', LivroController.atualizar);
livrosRoutes.delete('/:id', LivroController.deletar);
