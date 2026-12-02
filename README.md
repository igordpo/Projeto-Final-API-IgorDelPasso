# API de Tarefas

**Aluno:** Igor Del Passo Oliveira

API REST para gerenciamento de tarefas e categorias, desenvolvida com Node.js,
Express e MySQL. A aplicação organiza responsabilidades em controllers,
services, routes e configuração de banco de dados, seguindo o padrão MVC.

## Requisitos

- Node.js e npm
- MySQL Server e MySQL Workbench

## Como rodar o projeto

1. Abra um terminal na pasta raiz do projeto e instale as dependências:

   ```bash
   npm install
   ```

2. Crie seu arquivo de configuração local copiando `.env.example` para `.env`.
   No Windows PowerShell, use:

   ```powershell
   Copy-Item .env.example .env
   ```

   Edite o `.env` e configure as credenciais do seu MySQL, especialmente
   `DB_PASSWORD`. O arquivo também permite ajustar `DB_HOST`, `DB_PORT`,
   `DB_USER`, `DB_NAME` e `PORT`.

3. Abra `src/database/todo.sql` no MySQL Workbench e execute o script. **Atenção:**
   o script recria o banco `todo` e apaga os dados que já existirem nele.

4. Inicie a API:

   ```bash
   npm run dev
   ```

   Por padrão, ela fica disponível em `http://localhost:3000`.

5. Com o servidor ainda rodando, abra outro terminal na pasta do projeto e
   execute a suíte de conferência:

   ```bash
   npm run conferir
   ```

## Endpoints

Todas as rotas usam a base `http://localhost:3000`. As requisições de criação e
atualização recebem e retornam JSON. IDs não numéricos nas rotas de recurso
respondem com `400`.

### Tarefas

| Método | Rota | Descrição | Respostas |
|:--|:--|:--|:--|
| GET | `/tarefas` | Lista tarefas; pode receber os filtros `status` e `prioridade`. | `200` |
| GET | `/tarefas/:id` | Busca uma tarefa por ID. | `200`, `400`, `404` |
| POST | `/tarefas` | Cria uma tarefa. Campos obrigatórios: `titulo`, `prioridade` e `status`. `categoria_id` é opcional. | `201`, `400` |
| PUT | `/tarefas/:id` | Substitui os dados da tarefa. | `200`, `400`, `404` |
| PATCH | `/tarefas/:id` | Atualiza parcialmente uma tarefa, mantendo os campos não enviados. | `200`, `400`, `404` |
| DELETE | `/tarefas/:id` | Exclui uma tarefa. | `204`, `400`, `404` |

Valores aceitos:

- `prioridade`: `baixa`, `media` ou `alta`
- `status`: `a_fazer`, `fazendo` ou `feita`

Exemplos de filtros:

```text
GET /tarefas?status=fazendo
GET /tarefas?prioridade=alta
GET /tarefas?status=a_fazer&prioridade=media
```

As tarefas incluem o nome da categoria no campo `categoria`. Se `categoria_id`
apontar para uma categoria inexistente, a API responde `400`.

### Categorias

| Método | Rota | Descrição | Respostas |
|:--|:--|:--|:--|
| GET | `/categorias` | Lista categorias. | `200` |
| GET | `/categorias/:id` | Busca uma categoria por ID. | `200`, `400`, `404` |
| POST | `/categorias` | Cria uma categoria; requer o campo `nome`. | `201`, `400` |
| PUT | `/categorias/:id` | Atualiza o nome da categoria. | `200`, `400`, `404` |
| PATCH | `/categorias/:id` | Atualiza o nome da categoria. | `200`, `400`, `404` |
| DELETE | `/categorias/:id` | Exclui uma categoria sem tarefas associadas. | `204`, `400`, `404`, `409` |

Uma categoria associada a tarefas não pode ser excluída; nesse caso, a API
responde `409`.

### Resumo das respostas

- `200`: consulta ou atualização concluída.
- `201`: recurso criado.
- `204`: recurso excluído sem conteúdo de resposta.
- `400`: dados inválidos, ID não numérico, categoria inexistente em uma tarefa
  ou JSON malformado.
- `404`: recurso não encontrado.
- `409`: categoria ainda associada a tarefas.

## Diagrama de classes

![Diagrama de classes](docs/diagrama-classes.png)

## Acompanhamento do projeto

### Sprint 1 — Tarefas

**Quadro no início:**

![Quadro no início do Sprint 1](docs/sprint-inicio.png)

**Quadro no fim:**

![Quadro no fim do Sprint 1](docs/sprint1-fim.png)

**Placar do `npm run conferir`:** Sprint 1: **14 de 14**.

### Sprint 2 — Categorias e relacionamento

**Quadro no início:**

![Quadro no início do Sprint 2](docs/sprint2-inicio.png)

**Quadro no fim:**

![Quadro no fim do Sprint 2](docs/sprint2-fim.png)

**Placar do `npm run conferir`:**

- Sprint 1: **14 de 14**
- Sprint 2: **8 de 8**
- Bônus: **5 de 5**

## Reflexão final

- **O que aprendi:** Aprendi a estruturar uma API REST com Node.js e Express
  usando o padrão MVC, integrar a aplicação ao MySQL e implementar operações
  CRUD, relacionamentos entre tabelas, validações e tratamento de erros HTTP.
- **O que foi mais difícil:** A parte mais desafiadora foi integrar tarefas e
  categorias corretamente, especialmente garantir que as consultas retornassem
  os dados relacionados e que as chaves estrangeiras fossem tratadas com as
  respostas HTTP adequadas.
- **O que eu faria diferente:** Eu começaria definindo e testando os contratos
  das rotas e do banco desde o início, implementaria cada funcionalidade em
  etapas menores e executaria a suíte de conferência com frequência para
  identificar problemas de integração mais cedo.
