# Playwright Mark

Projeto de testes automatizados end-to-end (E2E) com **Playwright** e **TypeScript**.

A aplicação testada é o **Mark L**, um gerenciador de tarefas onde fazemos um CRUD completo:

| Operação | Na aplicação |
|---|---|
| **Create** | Cadastrar uma nova tarefa |
| **Read** | Listar as tarefas cadastradas |
| **Update** | Marcar e desmarcar uma tarefa como concluída |
| **Delete** | Excluir uma tarefa |

## Tecnologias

- [Playwright](https://playwright.dev/) com TypeScript para os testes
- API em Node.js com Express, TypeORM e SQLite (`apps/api`)
- Interface web estática servida com http-server (`apps/web`)

## Estrutura

```
.
├── apps/
│   ├── api/              # API REST das tarefas (porta 3333)
│   └── web/              # Interface web (porta 8080)
├── tests/
│   ├── home.spec.ts      # Valida que a aplicação está online
│   └── tasks.spec.ts     # Cadastro de tarefas
└── playwright.config.ts
```

## Como rodar o projeto

Fique à vontade para rodar o projeto na sua máquina e ver na prática a página onde os testes são executados.

### Pré-requisitos

- [Node.js](https://nodejs.org/) 22 ou superior
- [Yarn](https://yarnpkg.com/) 1.x

### 1. Instalar as dependências

```bash
# Raiz do projeto (Playwright)
yarn install
npx playwright install

# API
cd apps/api
npm install

# Web
cd ../web
yarn install
```

### 2. Criar o banco de dados

```bash
cd apps/api
npm run db:init
```

### 3. Subir a aplicação

Em dois terminais separados:

```bash
# Terminal 1: API em http://localhost:3333
cd apps/api
npm start
```

```bash
# Terminal 2: Web em http://localhost:8080
cd apps/web
npm start
```

Com tudo no ar, acesse http://localhost:8080 para usar a aplicação.

### 4. Rodar os testes

Na raiz do projeto:

```bash
# Executa todos os testes
npx playwright test

# Abre o relatório HTML da última execução
npx playwright show-report

# Executa em modo debug, passo a passo, com o navegador visível
npx playwright test --debug

# Abre a interface gráfica do Playwright
npx playwright test --ui
```
