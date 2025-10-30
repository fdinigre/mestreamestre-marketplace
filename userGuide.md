# Guia do Professores Marketplace

## Informações Básicas

**Propósito:** Compre e venda recursos educacionais digitais criados por professores brasileiros. Encontre atividades, planos de aula, jogos educativos e materiais didáticos alinhados com a BNCC.

**Acesso:** Público para navegação e busca. Login necessário para comprar, vender, favoritar, salvar buscas ou avaliar recursos. Acesso administrativo restrito a administradores do marketplace.

## Powered by Manus

O Professores Marketplace é construído com tecnologias modernas e escaláveis que garantem uma experiência rápida e confiável. Frontend desenvolvido em React 19 com TypeScript e Tailwind CSS 4, proporcionando interface moderna e responsiva. Backend construído com Express 4 e tRPC 11 para comunicação type-safe entre cliente e servidor. Banco de dados MySQL/TiDB gerenciado com Drizzle ORM para consultas eficientes e seguras. Visualização de dados com Recharts para gráficos interativos de analytics. Sistema de autenticação OAuth integrado com Manus permitindo login seguro e gerenciamento de sessões. Armazenamento de arquivos digitais em S3 com URLs seguras e acesso controlado. Busca inteligente com Fuse.js para resultados tolerantes a erros de digitação. Infraestrutura auto-escalável com CDN global garantindo acesso rápido de qualquer região do Brasil.

## Usando Seu Website

O Professores Marketplace oferece uma experiência completa para compradores, vendedores e administradores de recursos educacionais.

### Busca Rápida na Página Inicial

Na página inicial você encontra barra de busca proeminente no topo. Digite palavras-chave como "alfabetização", "matemática 5º ano" ou "atividades BNCC" e pressione Enter ou clique em "Buscar". Você será redirecionado para página de resultados com produtos correspondentes. Clique em "Busca avançada com filtros BNCC" abaixo da barra para acessar filtros detalhados por nível de ensino, disciplina, competências e muito mais.

### Busca Inteligente com Sugestões Personalizadas

Digite na barra de busca e veja sugestões automáticas aparecerem enquanto você digita. Sugestões vêm do seu histórico de buscas anteriores (ícone de relógio) e buscas salvas (ícone de estrela). Clique em qualquer sugestão para executar busca instantaneamente. Histórico mostra quantidade de resultados encontrados anteriormente. Após fazer login todas as suas buscas são salvas automaticamente no histórico. Clique em "Salvar Busca" para nomear e guardar filtros complexos que você usa frequentemente. Buscas salvas aparecem como tags azuis no topo da página permitindo carregar configuração completa com um clique. Remova busca salva clicando no X ao lado do nome.

### Filtros Avançados de Busca

Use filtros no painel lateral da página de busca para refinar resultados. Selecione Nível de Ensino, Ano/Série específico, Disciplina e Tipo de Recurso. Defina Faixa de Preço com valores mínimo e máximo. Escolha Avaliação Mínima para ver apenas produtos com 4+ estrelas, 3+ estrelas ou qualquer classificação. Expanda acordeões para selecionar Competências BNCC, Campos de Experiência (Educação Infantil) e Temas Transversais. Contador de filtros ativos aparece no topo do painel. Clique em "Limpar" para remover todos os filtros de uma vez.

### Sistema de Notificações

Clique no ícone de sino no menu superior para acessar notificações. O contador vermelho mostra quantas não lidas você possui. Vendedores recebem notificações sobre novas vendas e avaliações. Compradores são notificados sobre confirmações de compra e respostas dos vendedores. Na página de notificações clique no check para marcar como lida ou use "Marcar todas como lidas". Exclua notificações antigas clicando no ícone de lixeira. Cada notificação tem link direto para o produto relacionado.

### Favoritos e Wishlist

Salve produtos clicando no ícone de coração. Na página do produto clique em "Adicionar aos Favoritos". O ícone de coração no menu superior mostra quantos produtos você favoritou. Acesse "/favoritos" para ver sua lista completa. Na página de favoritos adicione produtos ao carrinho diretamente ou remova da lista. Use favoritos para criar wishlist de materiais que pretende adquirir futuramente.

### Carrinho de Compras

Clique em "Carrinho" no menu superior para acessar. O contador vermelho mostra quantos itens você adicionou. Na página de detalhes clique em "Adicionar ao Carrinho". Acesse "/carrinho" para revisar todos os itens antes de finalizar. O sistema calcula automaticamente o total incluindo produtos gratuitos. Remova itens indesejados clicando em "Remover". Clique em "Finalizar Compra" para adquirir todos os produtos de uma vez. Para produtos totalmente gratuitos o botão muda para "Obter Recursos" sem necessidade de pagamento. Após checkout todos os materiais ficam disponíveis em "Minhas Compras".

### Produtos Gratuitos

Vendedores podem oferecer recursos com preço R$ 0,00 para compartilhar materiais gratuitamente. Produtos gratuitos exibem "Grátis" em verde em vez do preço nos cards e páginas de detalhes. A categoria especial "Recursos Gratuitos" agrupa todos os materiais sem custo. Adicione produtos gratuitos ao carrinho normalmente. No checkout produtos gratuitos são processados sem pagamento indo direto para sua biblioteca.

### Vitrine Pública do Vendedor

Cada vendedor possui loja pública personalizada acessível via URL amigável. Clique no nome do vendedor em qualquer página de produto para visitar sua loja. A vitrine exibe foto de perfil, nome da loja, biografia e especialidades do vendedor. Estatísticas públicas mostram total de vendas, avaliação média e quantidade de produtos disponíveis. Todos os produtos publicados do vendedor aparecem organizados em cards com imagem, título, preço e informações educacionais. Vendedores configuram URL personalizada em Configurações usando formato "/loja/seu-nome" com validação de unicidade.

### Preview Gratuito de Produtos

Ao visualizar um produto procure pelo botão "Baixar Preview Grátis" na lateral direita. Vendedores podem disponibilizar PDF de preview que mostra amostras do material completo. Clique no botão para fazer download instantâneo sem necessidade de compra. Use o preview para avaliar qualidade e adequação do recurso antes de decidir pela compra.

### Sistema de Avaliações

Após comprar um recurso você pode avaliá-lo para ajudar outros professores. Acesse a página do produto e role até a seção de avaliação. Selecione de 1 a 5 estrelas e escreva comentário opcional sobre sua experiência. Clique em "Enviar Avaliação" para publicar. Você só pode avaliar produtos que comprou e apenas uma vez por produto. Veja média de avaliações e comentários de outros professores incluindo respostas dos vendedores na página de cada recurso.

### Para Compradores

Após fazer login clique em "Configurar Conta" para selecionar tipo "Comprador". Na página inicial use barra de busca proeminente para encontrar recursos rapidamente ou navegue pelas categorias. Use busca avançada para filtros detalhados incluindo avaliação mínima. Clique em qualquer produto para ver detalhes completos incluindo descrição, avaliações e respostas dos vendedores. Visite a loja pública do vendedor clicando no nome dele. Baixe preview gratuito quando disponível para avaliar material. Clique em "Adicionar ao Carrinho" para incluir produtos ou "Adicionar aos Favoritos" para salvar para depois. Acesse carrinho clicando no ícone no menu superior. Revise itens e clique em "Finalizar Compra". Após compra acesse "Minhas Compras" no menu superior para visualizar todos os materiais adquiridos. Clique em "Baixar" para fazer download dos arquivos sempre que precisar.

### Para Vendedores - Upload de Produtos

Configure conta como "Vendedor" ou "Ambos" na página de configuração. Acesse "Minha Loja" no menu superior e clique em "Adicionar Produto". Preencha título, descrição detalhada, preço em reais (ou R$ 0,00 para recursos gratuitos), categoria, nível de ensino, ano/série específico, disciplina e tipo de recurso. Clique na área de upload de "Imagem de Capa" para selecionar imagem JPG, PNG ou GIF de até 50MB. Na seção "Arquivo do Produto" selecione arquivo principal em PDF, DOC, DOCX, PPT ou PPTX. Opcionalmente faça upload de "Arquivo de Preview Gratuito" em PDF que compradores podem baixar sem custo. Acompanhe barra de progresso durante upload. Escolha entre salvar como "Rascunho" ou "Publicado" e clique em "Criar Produto". Produtos publicados entram em fila de moderação antes de ficarem visíveis publicamente.

### Para Vendedores - Criar Bundles

No dashboard do vendedor clique em "Criar Bundle" para agrupar produtos com desconto. Digite título atrativo como "Kit Completo de Alfabetização" e descrição opcional. Defina desconto percentual (0-100%) que será aplicado sobre preço total. Opcionalmente faça upload de imagem de capa para bundle. Na seção "Selecione os Produtos" marque pelo menos 2 produtos da sua loja que farão parte do bundle. Sistema calcula automaticamente preço total, desconto aplicado e economia para comprador. Escolha entre "Rascunho" ou "Publicado" e clique em "Criar Bundle".

### Para Vendedores - Personalizar Vitrine da Loja

No dashboard do vendedor clique em "Configurações" para personalizar vitrine pública. Na seção "URL da Loja" digite slug único usando apenas letras minúsculas, números e hífens. Clique em "Atualizar" para salvar URL personalizada no formato "/loja/seu-slug". Sistema valida unicidade e exibe link clicável para sua loja. Digite "Nome da Loja" atrativo que represente sua marca. Cole URL de foto de perfil hospedada online para dar identidade visual. Escreva "Biografia" de até 2000 caracteres contando sobre sua experiência como educador. Adicione "Especialidades" como Alfabetização ou Matemática. Clique em "Salvar Alterações" para atualizar. Todas essas informações aparecem publicamente na sua vitrine.

### Analytics de Vendas para Vendedores

No dashboard do vendedor clique em "Analytics" para acessar relatórios detalhados de desempenho. Selecione período de análise (últimas 24 horas, última semana, último mês ou todo período) no menu superior direito. Visualize Total de Vendas e Receita Total em cards destacados. Gráfico de linha mostra vendas e receita ao longo dos últimos 30 dias permitindo identificar tendências e picos de vendas. Seção "Produtos Mais Vendidos" exibe ranking dos seus produtos por número de vendas e receita gerada. Seção "Taxa de Conversão" mostra quantas visualizações cada produto recebe versus quantas vendas efetiva ajudando a identificar produtos com boa descrição e precificação.

### Gerenciamento de Avaliações para Vendedores

No dashboard do vendedor clique em "Avaliações" para acessar painel de gerenciamento. Você verá três estatísticas principais: Total de Avaliações recebidas, Média de Avaliação geral dos seus produtos e quantidade de avaliações Sem Resposta. Lista mostra todas as avaliações organizadas por produto com badges coloridos indicando status. Para responder avaliação clique em "Responder Avaliação", escreva mensagem e clique em "Enviar Resposta". Suas respostas aparecem publicamente na página do produto com destaque visual mostrando comprometimento com atendimento aos clientes.

### Para Administradores - Dashboard Administrativo Completo

Acesse "/admin" para acessar painel administrativo (apenas usuários com role de administrador). Dashboard exibe quatro métricas principais: Total de Usuários, Total de Produtos, Total de Vendas e Receita Total do marketplace. Interface organizada em cinco abas: Moderação, Vendedores, Vendas, Analytics e Configurações.

**Aba Moderação:** Lista todos os produtos aguardando aprovação com imagem, título, descrição e preço. Clique em "Aprovar" para publicar produto no marketplace ou "Rejeitar" para negar publicação (sistema solicitará motivo da rejeição). Contador mostra quantos produtos estão pendentes.

**Aba Vendedores:** Tabela completa de todos os vendedores cadastrados mostrando nome, email, nome da loja (com link clicável para vitrine pública), quantidade de produtos, total de vendas e receita gerada. Use para identificar vendedores mais ativos e monitorar crescimento do marketplace.

**Aba Vendas:** Selecione período de análise (dia, semana, mês ou todo) no menu superior. Visualize total de vendas e receita em cards destacados. Gráfico de linha mostra evolução de vendas e receita ao longo do tempo permitindo identificar tendências sazonais. Seção "Produtos Mais Vendidos" exibe top 10 produtos do marketplace inteiro com ranking visual, imagem, título, preço, quantidade de vendas e receita total gerada.

**Aba Analytics:** Gráfico de barras mostra crescimento de usuários nos últimos 30 dias permitindo avaliar sucesso de campanhas de marketing e crescimento orgânico do marketplace.

**Aba Configurações:** Ajuste comissão do marketplace digitando nova porcentagem (0-100%) e clicando em "Atualizar". Comissão atual é exibida acima do campo de entrada. Esta configuração afeta cálculo de receita líquida dos vendedores em futuras implementações de split de pagamento.

## Gerenciando Seu Website

Use painéis de gerenciamento da interface Manus para configurar e monitorar seu marketplace.

### Configurações Gerais

Acesse "Settings → General" para personalizar nome e logo do marketplace. Modifique variáveis VITE_APP_TITLE e VITE_APP_LOGO para refletir sua marca.

### Banco de Dados

Abra "Database" para visualizar e gerenciar dados de produtos, usuários, compras, avaliações, bundles, carrinho, notificações, favoritos, histórico de buscas, buscas salvas e configurações do marketplace. Use interface CRUD para adicionar, editar ou remover registros. Acesse informações de conexão no canto inferior esquerdo (lembre-se de habilitar SSL).

### Dashboard e Analytics

Monitore desempenho do marketplace em "Dashboard". Visualize estatísticas de visitantes únicos (UV) e visualizações de página (PV). Configure visibilidade do site e acompanhe métricas de crescimento.

### Domínios Personalizados

Em "Settings → Domains" modifique prefixo do domínio auto-gerado (xxx.manus.space) ou conecte domínio personalizado para dar identidade profissional ao seu marketplace.

## Perguntas Frequentes (FAQ)

Acesse a página de FAQ clicando em "Perguntas Frequentes (FAQ)" no rodapé da página inicial. A seção contém 12 perguntas e respostas organizadas em acordeões coloridos cobrindo tópicos como cadastro, vendas, compras, avaliações, bundles, favoritos, notificações, personalização de loja, formatos de arquivo aceitos e muito mais. Clique em qualquer pergunta para expandir e ler a resposta completa. Design inspirado no Mestre a Mestre com bordas coloridas e layout limpo. Seção de contato ao final oferece email de suporte para dúvidas não respondidas: suporte@professoresmarketplace.com.br

## Próximos Passos

Converse com IA Manus a qualquer momento para solicitar alterações ou adicionar funcionalidades. Explore o painel administrativo para monitorar crescimento do marketplace, aprove produtos de qualidade para manter alto padrão ou ajuste comissão conforme estratégia de negócio evolui!
