# Guia do Professores Marketplace

## Informações Básicas

**Propósito:** Compre e venda recursos educacionais digitais criados por professores brasileiros. Encontre atividades, planos de aula, jogos educativos e materiais didáticos alinhados com a BNCC.

**Acesso:** Público para navegação e busca. Login necessário para comprar, vender, favoritar ou avaliar recursos.

## Powered by Manus

O Professores Marketplace é construído com tecnologias modernas e escaláveis que garantem uma experiência rápida e confiável.

**Stack Tecnológica:** Frontend desenvolvido em React 19 com TypeScript e Tailwind CSS 4, proporcionando uma interface moderna e responsiva. Backend construído com Express 4 e tRPC 11 para comunicação type-safe entre cliente e servidor. Banco de dados MySQL/TiDB gerenciado com Drizzle ORM para consultas eficientes e seguras. Visualização de dados com Recharts para gráficos interativos de analytics.

**Autenticação:** Sistema de autenticação OAuth integrado com Manus, permitindo login seguro e gerenciamento de sessões. Suporte para diferentes tipos de conta (comprador, vendedor ou ambos).

**Armazenamento:** Arquivos digitais armazenados em S3 com URLs seguras e acesso controlado. Sistema de upload otimizado para PDFs, documentos Word, PowerPoint e materiais educacionais com limite de 50MB por arquivo.

**Deployment:** Infraestrutura auto-escalável com CDN global, garantindo acesso rápido de qualquer região do Brasil. Monitoramento contínuo e atualizações automáticas.

## Usando Seu Website

O Professores Marketplace oferece uma experiência completa para compradores e vendedores de recursos educacionais.

### Sistema de Notificações

Clique no ícone de sino no menu superior para acessar suas notificações. O contador vermelho mostra quantas notificações não lidas você possui. Vendedores recebem notificações sobre novas vendas e avaliações. Compradores são notificados sobre confirmações de compra e respostas dos vendedores às suas avaliações. Na página de notificações, clique no ícone de check para marcar individualmente como lida ou use "Marcar todas como lidas" no topo. Exclua notificações antigas clicando no ícone de lixeira. Cada notificação tem um link direto para o produto relacionado.

### Favoritos e Wishlist

Salve produtos que você gostou clicando no ícone de coração. Na página do produto, clique em "Adicionar aos Favoritos" para salvar. O ícone de coração no menu superior mostra quantos produtos você favoritou. Acesse "/favoritos" para ver sua lista completa de produtos salvos. Na página de favoritos, adicione produtos ao carrinho diretamente ou remova da lista. Use favoritos para criar uma wishlist de materiais que pretende adquirir futuramente.

### Carrinho de Compras

Clique no ícone "Carrinho" no menu superior para acessar seu carrinho. O contador vermelho mostra quantos itens você adicionou. Na página de detalhes de qualquer produto, clique em "Adicionar ao Carrinho" para incluir o recurso. Acesse "/carrinho" para revisar todos os itens antes de finalizar. O sistema calcula automaticamente o total, incluindo produtos gratuitos. Remova itens indesejados clicando no botão "Remover". Clique em "Finalizar Compra" para adquirir todos os produtos de uma vez. Para produtos totalmente gratuitos, o botão muda para "Obter Recursos" sem necessidade de pagamento. Após checkout, todos os materiais ficam disponíveis em "Minhas Compras".

### Produtos Gratuitos

Vendedores podem oferecer recursos com preço R$ 0,00 para compartilhar materiais gratuitamente. Produtos gratuitos exibem "Grátis" em verde em vez do preço nos cards e páginas de detalhes. A categoria especial "Recursos Gratuitos" agrupa todos os materiais sem custo. Adicione produtos gratuitos ao carrinho normalmente. No checkout, produtos gratuitos são processados sem pagamento, indo direto para sua biblioteca. Use materiais gratuitos para descobrir novos vendedores ou acessar recursos introdutórios.

### Busca Avançada com Filtros BNCC

Clique em "Buscar" no menu superior para acessar a busca avançada. Digite palavras-chave na barra de pesquisa para encontrar recursos específicos. Use os filtros no painel lateral para refinar sua busca por Nível de Ensino, Ano/Série específico, Disciplina, Tipo de Recurso e Faixa de Preço. Expanda "Competências BNCC" para selecionar as 10 competências gerais da Base Nacional Comum Curricular. Para Educação Infantil, filtre por Campos de Experiência. Escolha Temas Transversais como Alfabetização ou Educação Ambiental. Use o menu de ordenação para classificar por "Mais Recentes", "Mais Vendidos", "Menor Preço" ou "Maior Preço".

### Vitrine Pública do Vendedor

Cada vendedor possui uma loja pública personalizada acessível via URL amigável. Clique no nome do vendedor em qualquer página de produto para visitar sua loja. A vitrine exibe foto de perfil, nome da loja, biografia e especialidades do vendedor. Estatísticas públicas mostram total de vendas, avaliação média e quantidade de produtos disponíveis. Todos os produtos publicados do vendedor aparecem organizados em cards com imagem, título, preço e informações educacionais. Vendedores configuram sua URL personalizada em Configurações usando formato "/loja/seu-nome" com validação de unicidade.

### Preview Gratuito de Produtos

Ao visualizar um produto, procure pelo botão "Baixar Preview Grátis" na lateral direita. Vendedores podem disponibilizar um PDF de preview que mostra amostras do material completo. Clique no botão para fazer download instantâneo sem necessidade de compra. Use o preview para avaliar a qualidade e adequação do recurso antes de decidir pela compra.

### Sistema de Avaliações

Após comprar um recurso, você pode avaliá-lo para ajudar outros professores. Acesse a página do produto e role até a seção de avaliação. Selecione de 1 a 5 estrelas e escreva um comentário opcional sobre sua experiência. Clique em "Enviar Avaliação" para publicar. Você só pode avaliar produtos que comprou e apenas uma vez por produto. Veja a média de avaliações e comentários de outros professores, incluindo respostas dos vendedores, na página de cada recurso.

### Para Compradores

Após fazer login, clique em "Configurar Conta" para selecionar o tipo "Comprador". Na página inicial, navegue pelas categorias ou use a busca avançada para encontrar recursos específicos. Clique em qualquer produto para ver detalhes completos, incluindo descrição, avaliações de outros professores e respostas dos vendedores. Visite a loja pública do vendedor clicando no nome dele. Baixe o preview gratuito quando disponível para avaliar o material. Clique em "Adicionar ao Carrinho" para incluir produtos ou "Adicionar aos Favoritos" para salvar para depois. Acesse o carrinho clicando no ícone no menu superior. Revise os itens e clique em "Finalizar Compra". Após a compra, acesse "Minhas Compras" no menu superior para visualizar todos os materiais adquiridos. Clique em "Baixar" para fazer download dos arquivos sempre que precisar.

### Para Vendedores - Upload de Produtos

Configure sua conta como "Vendedor" ou "Ambos" na página de configuração. Acesse "Minha Loja" no menu superior e clique em "Adicionar Produto". Preencha título, descrição detalhada, preço em reais (ou R$ 0,00 para recursos gratuitos), categoria, nível de ensino, ano/série específico, disciplina e tipo de recurso. Clique na área de upload de "Imagem de Capa" para selecionar uma imagem JPG, PNG ou GIF de até 50MB. Na seção "Arquivo do Produto", selecione o arquivo principal em PDF, DOC, DOCX, PPT ou PPTX. Opcionalmente, faça upload de um "Arquivo de Preview Gratuito" em PDF que compradores podem baixar sem custo. Acompanhe a barra de progresso durante o upload. Escolha entre salvar como "Rascunho" ou "Publicado" e clique em "Criar Produto".

### Para Vendedores - Criar Bundles

No dashboard do vendedor, clique em "Criar Bundle" para agrupar produtos com desconto. Digite um título atrativo como "Kit Completo de Alfabetização" e uma descrição opcional. Defina o desconto percentual (0-100%) que será aplicado sobre o preço total. Opcionalmente, faça upload de uma imagem de capa para o bundle. Na seção "Selecione os Produtos", marque pelo menos 2 produtos da sua loja que farão parte do bundle. O sistema calcula automaticamente o preço total, desconto aplicado e economia para o comprador. Escolha entre "Rascunho" ou "Publicado" e clique em "Criar Bundle".

### Para Vendedores - Personalizar Vitrine da Loja

No dashboard do vendedor, clique em "Configurações" para personalizar sua vitrine pública. Na seção "URL da Loja", digite um slug único usando apenas letras minúsculas, números e hífens. Clique em "Atualizar" para salvar sua URL personalizada no formato "/loja/seu-slug". O sistema valida unicidade e exibe link clicável para sua loja. Digite um "Nome da Loja" atrativo que represente sua marca. Cole a URL de uma foto de perfil hospedada online para dar identidade visual. Escreva uma "Biografia" de até 2000 caracteres contando sobre sua experiência como educador. Adicione "Especialidades" como Alfabetização ou Matemática. Clique em "Salvar Alterações" para atualizar. Todas essas informações aparecem publicamente na sua vitrine.

### Analytics de Vendas para Vendedores

No dashboard do vendedor, clique em "Analytics" para acessar relatórios detalhados de desempenho. Selecione o período de análise (últimas 24 horas, última semana, último mês ou todo período) no menu superior direito. Visualize Total de Vendas e Receita Total em cards destacados. O gráfico de linha mostra vendas e receita ao longo dos últimos 30 dias, permitindo identificar tendências e picos de vendas. A seção "Produtos Mais Vendidos" exibe um ranking dos seus produtos por número de vendas e receita gerada. A seção "Taxa de Conversão" mostra quantas visualizações cada produto recebe versus quantas vendas efetiva, ajudando a identificar produtos com boa descrição e precificação.

### Gerenciamento de Avaliações para Vendedores

No dashboard do vendedor, clique em "Avaliações" para acessar o painel de gerenciamento. Você verá três estatísticas principais: Total de Avaliações recebidas, Média de Avaliação geral dos seus produtos e quantidade de avaliações Sem Resposta. A lista mostra todas as avaliações organizadas por produto, com badges coloridos indicando status. Para responder uma avaliação, clique em "Responder Avaliação", escreva sua mensagem e clique em "Enviar Resposta". Suas respostas aparecem publicamente na página do produto com destaque visual, mostrando seu comprometimento com o atendimento aos clientes.

## Gerenciando Seu Website

Use os painéis de gerenciamento da interface Manus para configurar e monitorar seu marketplace.

### Configurações Gerais

Acesse "Settings → General" para personalizar o nome e logo do marketplace. Modifique as variáveis VITE_APP_TITLE e VITE_APP_LOGO para refletir sua marca.

### Banco de Dados

Abra "Database" para visualizar e gerenciar dados de produtos, usuários, compras, avaliações, bundles, carrinho, notificações e favoritos. Use a interface CRUD para adicionar, editar ou remover registros. Acesse informações de conexão no canto inferior esquerdo (lembre-se de habilitar SSL).

### Dashboard e Analytics

Monitore o desempenho do marketplace em "Dashboard". Visualize estatísticas de visitantes únicos (UV) e visualizações de página (PV). Configure a visibilidade do site e acompanhe métricas de crescimento.

### Domínios Personalizados

Em "Settings → Domains", modifique o prefixo do domínio auto-gerado (xxx.manus.space) ou conecte um domínio personalizado para dar identidade profissional ao seu marketplace.

## Próximos Passos

Converse com a IA Manus a qualquer momento para solicitar alterações ou adicionar funcionalidades. Experimente adicionar produtos aos favoritos, receba notificações sobre vendas e avaliações, ou explore a wishlist para salvar materiais interessantes!
