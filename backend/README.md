# Backend - API de Livros:
API construída em Node.js para gerenciar livros (CRUD).

# Funcionalidades:
- Cadastro de livros: ID único (gerado automaticamente), Título, Número de páginas, Código ISBN e Editora.
- Edição de livros: permite editar qualquer campo, exceto o ID.
- Visualização de livros: todos os livros cadastrados aparecem no frontend.
- Deletar livros: todos os livros podem ser deletados, com confirmação prévia.

# Tecnologias:
- Node.js
- Express
- UUID
- CORS
- Zod

# Instalação:
Acesse a pasta do backend e instale as dependências:
cd backend
npm install

# Rodando a API:
Ambiente de Desenvolvimento: npm run dev
Ambiente de Produção: npm start

# Endpoints:
- GET /livros → Lista todos os livros
- GET /livros/:id → Busca um livro por ID
- POST /livros → Cria um livro
- PUT /livros/:id → Atualiza um livro
- DELETE /livros/:id → Deleta um livro

