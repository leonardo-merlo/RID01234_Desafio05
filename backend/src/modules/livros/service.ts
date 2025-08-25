import { LivroRepository } from "./repository";
import type { Livro } from "./schema";

export const LivroService = {
  listar: (): Livro[] => {
    return LivroRepository.getAll();
  },
  buscarPorId: (id: string): Livro | null => {
    return LivroRepository.getById(id) || null;
  },
  criar: (livro: Livro): Livro => {
    return LivroRepository.create(livro);
  },
  atualizar: (id: string, livro: Livro): Livro | null => {
    return LivroRepository.update(id, livro);
  },
  deletar: (id: string): boolean => {
    return LivroRepository.delete(id);
  },
};
