# Mestre a Mestre - Guia do Usuário

**Propósito:** Marketplace de recursos educacionais onde professores compram e vendem materiais didáticos criados por educadores. Suporta contas de comprador, vendedor ou ambos. Recursos incluem busca avançada com filtros BNCC, upload de arquivos, bundles com desconto, avaliações, carrinho de compras, produtos gratuitos, favoritos, notificações e vitrine personalizada para vendedores.

**Acesso:** Público para navegação. Login obrigatório para comprar, vender ou interagir.

---

## Powered by Manus

**Stack Tecnológica:** React 19 + TypeScript + Tailwind CSS 4 + tRPC 11 + Express 4 no frontend. Node.js 22 + MySQL/TiDB no backend. Drizzle ORM para banco de dados. Manus OAuth para autenticação. S3 para armazenamento de arquivos. Recharts para gráficos analytics. Fuse.js para busca inteligente.

**Deployment:** Infraestrutura auto-escalável com CDN global garantindo performance e disponibilidade mundial.

---

## Usando Seu Marketplace

### Página Inicial e Busca

Acesse a homepage para ver recursos em destaque organizados por 17 categorias educacionais brasileiras. Use a barra de busca proeminente no topo para encontrar materiais por palavra-chave. Clique em "Busca avançada com filtros BNCC" para acessar filtros detalhados incluindo nível de ensino, ano/série, disciplina, 10 competências gerais da BNCC, campos de experiência para Educação Infantil, tipo de recurso, faixa de preço e avaliação mínima. Buscas são salvas automaticamente no histórico e sugestões aparecem enquanto você digita.

### Criando Conta e Escolhendo Tipo

Clique em "Configurar Conta" após login para selecionar tipo de conta: Comprador (para adquirir recursos), Vendedor (para criar e vender materiais) ou Ambos. Esta escolha define quais funcionalidades você acessa.

### Comprando Recursos

Navegue produtos clicando em cards. Página de detalhes mostra título, descrição, preço (ou "Grátis" em verde), imagem de capa, informações do vendedor com link para loja, botão de download de preview gratuito em PDF (quando disponível) e seção de avaliações. Clique em "Adicionar ao Carrinho" ou "Obter Grátis" para produtos sem custo. Acesse carrinho pelo ícone no header mostrando contador de itens. Revise compras e clique em "Finalizar Compra" (checkout simplificado para produtos gratuitos). Produtos adquiridos aparecem em "Minhas Compras" com botão de download do arquivo principal.

### Vendendo Recursos

Vendedores acessam "Dashboard do Vendedor" para ver estatísticas (vendas totais, receita, produtos publicados). Clique em "Adicionar Novo Produto" para fazer upload. Formulário solicita título, descrição, categoria, preço (R$ 0,00 para gratuitos), disciplina, nível de ensino, ano específico, tipo de recurso, competências BNCC (seleção múltipla), campos de experiência e temas. Faça upload de imagem de capa (PNG/JPG até 5MB), arquivo principal do produto (PDF/DOC/PPT até 50MB) e opcionalmente preview gratuito em PDF. Barra de progresso mostra upload. Produtos entram em fila de moderação aguardando aprovação administrativa.

### Criando Bundles

Vendedores clicam em "Criar Bundle" no dashboard para agrupar 2+ produtos com desconto. Selecione produtos da lista, defina desconto percentual e veja cálculo automático de economia. Bundles aparecem como ofertas especiais.

### Avaliações e Feedback

Após compra, acesse produto em "Minhas Compras" e clique em "Avaliar". Escolha 1-5 estrelas e adicione comentário opcional (até 500 caracteres). Vendedores veem avaliações em "Minhas Avaliações" com estatísticas (total, média, sem resposta). Clique em "Responder" para enviar mensagem ao comprador (até 1000 caracteres). Respostas aparecem publicamente na página do produto com destaque verde.

### Favoritos e Notificações

Clique no ícone de coração em qualquer produto para adicionar aos favoritos. Acesse lista completa em "Favoritos" pelo header. Adicione produtos favoritos ao carrinho diretamente. Notificações (sino no header com contador) alertam sobre vendas, novas avaliações, respostas de vendedores e confirmações de compra. Clique em notificação para marcar como lida ou use "Marcar Todas como Lidas".

### Personalizando Sua Loja

Vendedores acessam "Configurações" para personalizar perfil público. Defina nome da loja, faça upload de foto de perfil, escreva biografia e liste especialidades. Configure slug único para URL personalizada (ex: /loja/seu-slug). Validação automática garante unicidade. Vitrine pública exibe perfil completo, estatísticas (vendas totais, avaliação média) e todos os produtos publicados.

### Analytics de Vendas

Vendedores acessam "Analytics" para visualizar gráficos interativos de vendas ao longo do tempo com filtros por período (7 dias, 30 dias, 90 dias, 1 ano). Veja ranking top 10 produtos mais vendidos, receita por produto e taxa de conversão (visualizações vs vendas). Dashboard mostra métricas em tempo real.

### Buscas Inteligentes e Salvas

Digite na busca para ver sugestões automáticas baseadas no seu histórico com contador de resultados. Após aplicar filtros complexos, clique em "Salvar Busca" e dê nome personalizado. Buscas salvas aparecem como tags azuis permitindo carregar configuração completa instantaneamente. Exclua buscas salvas clicando no X.

### Sobre e FAQ

Clique em "Sobre" no rodapé para conhecer missão, comunidade e estatísticas do Mestre a Mestre. Acesse "Perguntas Frequentes (FAQ)" para 12 perguntas organizadas em acordeões coloridos cobrindo cadastro, vendas, compras, avaliações, bundles, favoritos, notificações, personalização de loja e formatos aceitos. Email de suporte: suporte@professoresmarketplace.com.br

---

## Gerenciando Seu Marketplace

### Painel Administrativo

Administradores acessam "/admin" para controle total. Aba "Visão Geral" mostra estatísticas globais (total de usuários, produtos, vendas, receita). Aba "Moderação de Produtos" lista produtos pendentes com botões "Aprovar" ou "Rejeitar" (com motivo). Aba "Gerenciar Usuários" exibe tabela com nome, email, role e tipo de conta. Aba "Vendedores" mostra estatísticas individuais (produtos, vendas, receita). Aba "Relatórios de Vendas" apresenta gráfico de vendas por período e top 10 produtos globais. Aba "Crescimento de Usuários" visualiza novos cadastros ao longo do tempo. Aba "Configurações" permite ajustar comissão do marketplace (0-100%).

### Preview e Código

Clique no botão "View" no card do projeto ou ícone no header do Chatbox para abrir painel Preview mostrando servidor de desenvolvimento ao vivo. Navegue para painel "Code" para visualizar árvore de arquivos e baixar código completo.

### Dashboard e Analytics

Após publicar, acesse painel "Dashboard" para monitorar status, controlar visibilidade e ver analytics (UV/PV) do site publicado.

### Banco de Dados

Painel "Database" oferece interface CRUD visual para gerenciar dados. Informações completas de conexão (host, porta, usuário, senha, SSL) aparecem no canto inferior esquerdo. Lembre-se de habilitar SSL ao conectar ferramentas externas.

### Configurações Gerais

Em "Settings → General" personalize nome e logo do marketplace. Modifique variáveis VITE_APP_TITLE (para "Mestre a Mestre") e VITE_APP_LOGO para refletir sua marca.

### Notificações do Sistema

"Settings → Notifications" configura notificações para API de notificações integrada (requer feature web-db-user).

### Variáveis de Ambiente Secretas

"Settings → Secrets" permite visualizar, editar e excluir variáveis ENV existentes de forma segura. Para adicionar NOVAS secrets durante integração de APIs, use ferramenta webdev_request_secrets que cria card de input.

### Domínios Personalizados

Em "Settings → Domains" modifique prefixo do domínio auto-gerado (xxx.manus.space) ou conecte domínio personalizado para dar identidade profissional ao seu marketplace.

---

## Próximos Passos

**Para renomear o marketplace para "Mestre a Mestre":** Acesse Management UI → Settings → General e altere VITE_APP_TITLE para "Mestre a Mestre". Isso atualizará automaticamente o nome em todo o site.

Converse com IA Manus a qualquer momento para solicitar alterações ou adicionar funcionalidades. Explore o painel administrativo para monitorar crescimento do marketplace, aprove produtos de qualidade para manter alto padrão ou ajuste comissão conforme estratégia de negócio evolui!
