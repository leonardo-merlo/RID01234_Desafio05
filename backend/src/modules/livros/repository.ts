import type { Livro } from "./schema";
import { v4 as uuid } from "uuid";

const livros: Livro[] = [];

export const LivroRepository = {
  getAll: (): Livro[] => {
    return livros
  },
  getById: (id: string): Livro | undefined => {
    return livros.find(livro => livro.id === id);
  },
  create: (livro: Livro): Livro => {
    const novoLivro = {...livro, id: uuid() };
    livros.push(novoLivro);
    return novoLivro;
  },
  update: (id: string, livroAtualizado: Livro): Livro | null => {
    const index = livros.findIndex((livro) => livro.id === id);
    if (index === -1) {
      return null;
    }
    livros[index] = { ...livros[index], ...livroAtualizado };
    return livros[index];
  },
  delete: (id: string): boolean => {
    const index = livros.findIndex((l) => l.id === id);
    if (index === -1) return false;
    livros.splice(index, 1);
    return true;
  },
};
