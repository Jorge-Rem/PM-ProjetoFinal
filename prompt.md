1.) Caso ainda não exista, crie a pasta lab-sys.
2.) Se a pasta lab-sys/backend não estiver criada, adicione-a manualmente.
3.) Dentro do diretório backend, inicialize o projeto Node.js com npm init -y e instale os pacotes necessários:
npm install express mongoose cors dotenv.
4.) Retorne para a pasta raiz lab-sys.
5.) Execute o comando:
npm create vite@latest frontend -- --template react
(Esse comando criará automaticamente a pasta frontend já configurada com React + Vite.)
6.) Acesse o diretório frontend com cd frontend.
7.) Instale as dependências padrão do Vite/React com: npm install.
8.) Em seguida, instale as dependências específicas do projeto: npm install axios react-router-dom.
9.) No backend, configure a estrutura contendo: node_modules, models, routes, controllers e o arquivo server.js.
10.) No frontend, mantenha a organização padrão com node_modules, src/pages, src/services e src/App.jsx.
11.) No backend, crie um .gitignore incluindo node_modules e o arquivo .env.
12.) No frontend, crie outro .gitignore para ignorar a pasta node_modules.
13.) Adicione um .env no backend com a string de conexão do Docker:
MONGO_URI=mongodb://root:example@localhost:27017/lab_system?authSource=admin
14.) Na raiz lab-sys, crie o arquivo docker-compose.yml com o serviço do MongoDB usando:
- imagem mongo:latest;
- porta 27017 mapeada;
- variáveis MONGO_INITDB_ROOT_USERNAME=root e MONGO_INITDB_ROOT_PASSWORD=example.
15.) Estruture os modelos de dados com os seguintes atributos:
- Instituição: nome, sigla, CNPJ (opcional), endereço (opcional), status.
- Curso: instituição (ref), nome, turno(s), status.
- Professor: nome, e-mail institucional, telefone (opcional), status.
- Disciplina: codigo (String obrigatório), curso (ref), nome, carga horária, professor (ref opcional), status.
- Laboratório: nome/identificador, capacidade, localização (opcional), status.
- Bloco: turno, diaSemana, início, fim, ordem.
- Aula: semestre, cursoId, disciplinaId, professorId, laboratorioId, diaSemana, blocos (refs), dataInicio (opcional), dataFim (opcional).
16.) Crie no backend os seguintes arquivos conforme a lógica abaixo:

**models/**  
- Criar os 8 schemas: Instituicao.js, Curso.js, Professor.js, Disciplina.js, Laboratorio.js, Bloco.js, Aula.js.  

**controllers/**  
- Criar o helper `_crudControllerFactory.js`, contendo a função `createCrudController(Model)` que retorna: create, getAll, getById, update, delete.  
  - `update`: usar `findByIdAndUpdate` com `{ new: true, runValidators: true }`.  
  - `create`: tratar erros com catch e responder status 400.  

- Usar a factory para: instituicaoController.js, professorController.js, laboratorioController.js e blocoController.js.  

- Em **cursoController.js**, sobrescrever `getAll` usando `.populate('instituicaoId')`.  

- Em **disciplinaController.js**, sobrescrever `getAll` com `.populate('cursoId').populate('professorId')`.  

- Em **aulaController.js**, aplicar as regras principais:  
  - `getAll`: popular disciplinaId, professorId, laboratorioId, blocos, cursoId.  
  - `create`: realizar duas verificações de conflito antes do save:  
    1. **Laboratório** — semestre, laboratorioId, diaSemana e `{ $in: req.body.blocos }`.  
       → Se houver conflito, retornar 409 com “Conflito de Laboratório...”.  
    2. **Professor** — semestre, professorId, diaSemana e `{ $in: req.body.blocos }`.  
       → Se houver conflito, retornar 409 com “Conflito de Professor...”.  
  - `delete`: usar `findByIdAndDelete`.  

**routes/**  
- Criar as 8 rotas correspondentes às entidades, conectando POST, GET, PUT e DELETE aos controllers.  


17.) No frontend, criar os arquivos com a seguinte estrutura:

**src/index.css**  
- Adicionar estilos globais para layout profissional.  
- Utilizar `grid-template-columns: 1fr 2fr` para formularios.  
- Criar estilos com cores específicas para botões de editar, apagar e cancelar.  

**src/index.jsx ou main.jsx**  
- Remover `<React.StrictMode>`.  

**src/App.jsx**  
- Configurar as 8 rotas usando `react-router-dom` e `NavLink` para destacar a rota ativa.  

**src/services/api.js**  
- Criar a função `createCrudService(endpoint)` contendo getAll, getById, create, update e delete usando axios.  

**src/pages/**  
- Criar as páginas: InstituicaoPage.jsx, ProfessorPage.jsx, LaboratorioPage.jsx, BlocoPage.jsx, CursoPage.jsx, DisciplinaPage.jsx — todas utilizando createCrudService, useState e useEffect.  

  - Em **DisciplinaPage.jsx**:  
    - Incluir o campo `codigo`.  
    - Converter `cargaHoraria` para Number antes do submit.  
    - Enviar `professorId` como null caso venha vazio.  
    - Em `handleEdit`, ajustar IDs populados (ex.: `cursoId: item.cursoId?._id`).  

**AlocacaoPage.jsx**  
- Um useEffect inicial deve buscar dados de disciplina, professor, laboratorio, bloco e aula.  
- Outro useEffect deve filtrar blocos com base no dia selecionado.  
- Outro deve preencher professorId e cursoId automaticamente ao selecionar disciplina.  
- Os blocos devem ser marcados por checkbox.  
- O submit deve tratar erro 409 mostrando `error.response.data.msg`.  

**ConsultaHorarioPage.jsx**  
- Criar três filtros: filtroLab, filtroProf, filtroCurso.  
- A grade deve ser montada com blocosUnicos (agrupados por horário início–fim).  
- A célula deve exibir aulas encontradas com base no dia e ordem do bloco.  