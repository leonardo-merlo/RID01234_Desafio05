import { z } from "zod";

export const LivroSchema = z.object({
  id: z.string().optional(),
  titulo: z.string().min(1, "O título é obrigatório"),
  num_paginas: z.number().positive("O número de páginas deve ser maior que 0"),
  isbn: z.string().min(1, "O ISBN é obrigatório"),
  editora: z.string().min(1, "A editora é obrigatória"),
});

export type Livro = z.infer<typeof LivroSchema>;
