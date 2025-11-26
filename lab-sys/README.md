# Sistema de Laboratórios (Lab-Sys)

Sistema para gerenciamento de laboratórios, alocação de aulas e consulta de horários.

## Estrutura do Projeto

```
lab-sys/
├── backend/          # API Node.js + Express + MongoDB
├── frontend/         # Interface React + Vite
└── docker-compose.yml # Configuração do MongoDB
```

## Como executar

### 1. Iniciar o MongoDB
```bash
docker-compose up -d
```

### 2. Iniciar o Backend
```bash
cd backend
npm start
```
O servidor estará disponível em: http://localhost:3000

### 3. Iniciar o Frontend
```bash
cd frontend
npm run dev
```
A interface estará disponível em: http://localhost:5173

## Funcionalidades

- **Instituições**: Cadastro de instituições de ensino
- **Cursos**: Cadastro de cursos vinculados às instituições
- **Professores**: Cadastro de professores
- **Disciplinas**: Cadastro de disciplinas com vinculação a cursos e professores
- **Laboratórios**: Cadastro de laboratórios
- **Blocos**: Definição de horários de aula
- **Alocação**: Alocação de aulas com verificação de conflitos
- **Consulta**: Visualização de grade de horários com filtros

## Tecnologias Utilizadas

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- CORS
- dotenv

### Frontend
- React
- Vite
- React Router DOM
- Axios

### Banco de Dados
- MongoDB (via Docker)

## API Endpoints

Todas as entidades possuem endpoints CRUD:
- GET /api/{entidade} - Listar todos
- GET /api/{entidade}/:id - Buscar por ID
- POST /api/{entidade} - Criar novo
- PUT /api/{entidade}/:id - Atualizar
- DELETE /api/{entidade}/:id - Excluir

Entidades disponíveis:
- instituicoes
- cursos
- professores
- disciplinas
- laboratorios
- blocos
- aulas