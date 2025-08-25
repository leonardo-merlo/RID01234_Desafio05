import type { Request, Response } from 'express';
import { LivroService } from './service';
import { LivroSchema } from './schema';
import type { Livro } from './schema';

export const LivroController = {
  listar: (req: Request, res: Response) => {
    const livros = LivroService.listar();
    res.json(livros);
  },
  buscarPorId: (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const livro = LivroService.buscarPorId(id);
    if (!livro) {
      return res.status(404).json({ message: "Livro não encontrado" });
    }
    res.json(livro);
  },
  criar: (req: Request, res: Response) => {
    try {
      const livroValidado = LivroSchema.parse(req.body);
      const novoLivro = LivroService.criar(livroValidado);
      res.status(201).json(novoLivro);
    } catch (e: any) {
      res.status(400).json(e);
    }
  },
  atualizar: (req: Request<{ id: string }, Livro>, res: Response) => {
    try {
      const livroValidado = LivroSchema.parse(req.body);
      const atualizado = LivroService.atualizar(req.params.id, livroValidado);
      if (!atualizado) {
        return res.status(404).json({ message: "Livro não encontrado" });
      };
      res.json(atualizado);
    } catch (e: any) {
      res.status(400).json({ error: e.errors });
    }
  },
  deletar: (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params
    const deletado = LivroService.deletar(id);
    if (!deletado) {
      return res.status(404).json({ message: "Livro não encontrado" });
    }
    res.status(204).send();
  },
}
