1.) Crie os arquivos necessários no frontend aplicando o Novo Design System atualizado:

Execute o comando para instalar os ícones: npm install react-icons.

No arquivo src/index.css, configure as Variáveis CSS com a nova paleta e os novos padrões visuais (--primary: #1e90ff, --secondary: #ff7f50, --shadow: 0 4px 10px rgba(0,0,0,0.15), --border-radius: 10px) e implemente as utilitárias do design:

Layout: .page-header (topo com padding ampliado), .page-title (fonte Poppins), .page-subtitle, .content-grid (grid responsivo de 3 colunas nos desktops).

Cards: .card (sombra suave e bordas arredondadas), .card-header (suporte para ícones e fundo levemente colorido), .card-title, .card-body, .table-card (card com borda destacada).

Formulários: .form-group, .form-label, .form-input (foco com glow azul e bordas mais espessas), .form-checkbox, .checkbox-group.

Botões: .btn (base minimalista), .btn-primary (gradiente azul → roxo), .btn-success (verde neon), .btn-danger (vermelho escuro com hover animado), .btn-sm (botão compacto sem borda).

Tabelas: .table (cabeçalho em fundo cinza-escuro, linhas com hover suave), .table-wrapper (scroll horizontal e vertical), .table-header.

Status: .status-badge, .status-active (verde-limão), .status-inactive (vermelho queimado).

No arquivo src/App.jsx, implemente um layout com Sidebar fixa no lado esquerdo, usando ícones do react-icons/fa, com fundo em tom escuro e destaque no hover. No lado direito, mantenha a área principal responsável pela renderização das rotas.

Na pasta src/pages/:

Atualize ou crie todas as páginas (InstituicaoPage.jsx, CursoPage.jsx etc.) utilizando a estrutura base:

Header: use <div className="page-header"> com título e subtítulo contextualizados.

Layout: utilize <div className="content-grid"> para distribuir o formulário (primeira coluna) e a tabela (demais colunas).

Formulários: envolva o conteúdo em <div className="card">; no <div className="card-header">, posicione um ícone FaIcon alinhado ao título.

Tabelas: envolva a tabela em <div className="table-card">.

Inputs: aplique .form-input em todos os campos de texto/número e .form-group como contêiner padrão.

Ações: utilize .action-buttons com botões contendo ícones como FaEdit e FaTrash.