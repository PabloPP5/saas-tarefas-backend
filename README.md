# Gerenciador de Tarefas SaaS (Backend)

Uma API REST desenvolvida em **Node.js** e **TypeScript** para gerenciamento de tarefas de forma segura, simulando a estrutura de um SaaS onde cada usuário tem acesso isolado e privado aos seus próprios dados.

## Tecnologias

* **Runtime:** Node.js
* **Linguagem:** TypeScript
* **Framework:** Express
* **Banco de Dados:** PostgreSQL (rodando em container Docker)
* **ORM:** Prisma
* **Validação:** Zod
* **Segurança:** bcrypt (hash de senhas) e JWT (JSON Web Tokens)

## Como usar a API

Depois de clonar o projeto e instalar as dependências com **`npm install`**, segue os passos:

### 1. Iniciar o Banco de Dados (Docker):
Certifica-te de que o Docker está aberto e executa no terminal:
```bash
docker-compose up -d
```
### 2. Rodar as migrations e ligar o servidor:
```bash
npx prisma migrate dev
npm run dev
```
### 3. Para criar uma conta de usuário:
Manda um POST no Postman para http://localhost:3000/users com a estrutura:
```json
{
  "name": "Seu Nome",
  "email": "seu-email@example.com",
  "password": "suasenhasupersegura"
}
```
### 4. Para fazer login (e pegar o Token JWT):
Manda um POST no Postman para http://localhost:3000/auth/login:
```json
{
  "email": "seu-email@example.com",
  "password": "suasenhasupersegura"
}
```
  ### Observação: Guarda o token gerado no retorno para usar na autenticação Bearer Token nas próximas requisições.
### 5. Para cadastrar uma tarefa:
Manda um POST (enviando o Token JWT no cabeçalho de autorização) para http://localhost:3000/tasks:
```json
{
  "title": "Estudar java",
  "description": "POO o mais importante"
}
```
### 6. Para listar suas tarefas privadas:
Acede no Postman usando um GET para http://localhost:3000/tasks (enviando o Token JWT de autenticação).

### 7. Para deletar uma tarefa:
Mande um DELETE (enviando o Token JWT no cabeçalho de autorização) para http://localhost:3000/tasks/:id substituindo o :id pelo ID real da tarefa cadastrada:
```bash
# Exemplo de requisição no terminal (ou configure diretamente no Postman):
DELETE http://localhost:3000/tasks/id-da-tarefa-aqui
```
