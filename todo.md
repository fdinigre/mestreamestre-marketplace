# Professores Marketplace - TODO

## Fase 1: Schema do Banco de Dados e Modelos
- [x] Criar tabela de produtos (resources)
- [x] Criar tabela de categorias
- [x] Criar tabela de compras/pedidos
- [x] Criar tabela de arquivos comprados
- [x] Criar tabela de avaliações/reviews
- [x] Adicionar campo de tipo de conta (vendedor/comprador) ao usuário

## Fase 2: Autenticação e Tipos de Conta
- [x] Implementar seleção de tipo de conta (vendedor/comprador) no primeiro login
- [x] Criar procedimento para atualizar tipo de conta do usuário
- [x] Adicionar validação de permissões por tipo de conta

## Fase 3: Homepage e Interface de Navegação
- [x] Criar página inicial com recursos em destaque
- [x] Implementar navegação principal
- [x] Criar grid de produtos
- [x] Adicionar categorias na navegação

## Fase 4: Dashboard do Vendedor e Upload de Recursos
- [x] Criar dashboard do vendedor
- [x] Implementar formulário de upload de produto
- [ ] Adicionar upload de arquivos para S3 (placeholder implementado)
- [x] Criar upload de imagem de capa
- [ ] Implementar upload de thumbnails/previews
- [x] Adicionar gerenciamento de produtos do vendedor

## Fase 5: Páginas de Detalhes do Produto
- [x] Criar página de detalhes do produto
- [x] Mostrar imagens e descrição completa
- [x] Exibir avaliações de compradores
- [x] Adicionar botão de compra

## Fase 6: Carrinho de Compras e Sistema de Checkout
- [ ] Implementar carrinho de compras
- [ ] Criar página de checkout
- [ ] Integrar sistema de pagamento
- [ ] Processar pedidos e salvar no banco

## Fase 7: Dashboard do Comprador e Acesso aos Arquivos
- [x] Criar dashboard do comprador
- [x] Mostrar histórico de compras
- [x] Implementar download de arquivos comprados
- [ ] Adicionar sistema de avaliações

## Fase 8: Busca, Filtros e Navegação por Categorias
- [ ] Implementar busca de produtos
- [ ] Adicionar filtros (preço, categoria, série)
- [ ] Criar navegação por categorias
- [ ] Implementar ordenação de resultados

## Fase 9: Testes e Preparação para Deploy
- [ ] Testar fluxo completo de vendedor
- [ ] Testar fluxo completo de comprador
- [ ] Verificar upload e download de arquivos
- [ ] Criar checkpoint para deploy
- [ ] Criar guia do usuário (userGuide.md)

## Novas Funcionalidades - Busca e Filtros Avançados

- [x] Adicionar campos BNCC ao schema de produtos (competências, campos de experiência)
- [x] Criar tabela de competências BNCC no banco de dados
- [x] Criar tabela de campos de experiência no banco de dados
- [x] Adicionar campos detalhados de classificação (ano específico, tipo de recurso, temas)
- [x] Implementar busca por texto (título e descrição)
- [x] Criar filtros por nível de ensino
- [x] Criar filtros por ano/série específico
- [x] Criar filtros por disciplina
- [x] Criar filtros por competências BNCC (múltipla seleção)
- [x] Criar filtros por campos de experiência (Educação Infantil)
- [x] Criar filtros por tipo de recurso
- [x] Criar filtros por faixa de preço
- [x] Adicionar ordenação (mais vendidos, mais recentes, menor/maior preço)
- [ ] Atualizar formulário de upload com novos campos BNCC
- [x] Criar interface de busca e filtros na homepage
- [x] Implementar página de resultados de busca

## Sistema de Avaliações e Reviews

- [x] Criar procedimento tRPC para adicionar review
- [x] Criar procedimento tRPC para listar reviews de um produto
- [x] Criar procedimento tRPC para calcular média de avaliações
- [x] Adicionar validação para permitir apenas compradores avaliarem
- [x] Criar componente de formulário de avaliação
- [x] Criar componente de exibição de reviews
- [x] Adicionar sistema de estrelas (1-5)
- [x] Permitir comentários de texto nas avaliações
- [x] Exibir média de avaliações na página do produto
- [x] Exibir lista de reviews na página do produto
- [ ] Adicionar reviews ao card de produto (média e quantidade)
- [ ] Implementar ordenação de reviews (mais recentes, mais úteis)

## Painel de Avaliações do Vendedor

- [x] Adicionar campo de resposta do vendedor na tabela de reviews
- [x] Criar procedimento tRPC para vendedor responder avaliação
- [x] Criar procedimento tRPC para listar avaliações dos produtos do vendedor
- [x] Criar página de painel de avaliações do vendedor
- [x] Exibir lista de avaliações recebidas com filtros por produto
- [x] Adicionar formulário de resposta para cada avaliação
- [x] Exibir respostas do vendedor na lista de reviews pública
- [x] Adicionar notificação visual para avaliações sem resposta
- [x] Implementar estatísticas de avaliações no dashboard do vendedor

## Analytics de Vendas e Personalização da Loja

- [x] Adicionar campos de perfil do vendedor (bio, foto, especialidades)
- [ ] Criar página pública de perfil/loja do vendedor
- [x] Implementar analytics de vendas por período (dia, semana, mês)
- [x] Adicionar gráfico de vendas ao longo do tempo
- [x] Mostrar produtos mais vendidos do vendedor
- [x] Exibir receita por produto
- [x] Adicionar métricas de conversão (visualizações vs vendas)
- [x] Criar página de configurações da loja
- [x] Permitir upload de foto de perfil do vendedor
- [x] Adicionar campo de biografia/descrição da loja
- [x] Mostrar especialidades/áreas de atuação
- [ ] Exibir informações do vendedor nas páginas de produto
- [ ] Criar link para perfil público do vendedor


## Upload Real de Arquivos e Sistema de Bundles

### Upload de Arquivos
- [x] Implementar upload de arquivo principal (produto) para S3
- [x] Implementar upload de arquivo de preview gratuito (PDF)
- [x] Adicionar validação de tipo de arquivo (PDF, DOC, PPT, etc)
- [x] Adicionar validação de tamanho de arquivo (limite de 50MB)
- [x] Atualizar formulário de upload com campos de arquivo
- [x] Implementar preview do PDF gratuito na página do produto
- [x] Adicionar botão de download do preview
- [x] Garantir que apenas compradores possam baixar arquivo principal
- [x] Adicionar indicador de progresso durante upload
- [x] Armazenar metadados do arquivo (tamanho, tipo, nome original)

### Sistema de Bundles
- [x] Criar tabela de bundles no banco de dados
- [x] Criar tabela de relacionamento bundle-produtos
- [x] Adicionar campo de desconto percentual no bundle
- [x] Criar página de criação de bundle para vendedores
- [x] Permitir seleção múltipla de produtos do vendedor
- [x] Calcular preço total e preço com desconto automaticamente
- [ ] Criar página pública de visualização de bundle
- [ ] Implementar compra de bundle (todos os produtos de uma vez)
- [ ] Adicionar bundles ao dashboard do vendedor (listagem)
- [ ] Exibir bundles disponíveis na página inicial
- [ ] Adicionar badge "Bundle" nos cards de produtos que fazem parte de bundles


## Vitrine Pública do Vendedor

- [x] Adicionar campo de slug/URL personalizada ao perfil do vendedor
- [x] Criar página pública de vitrine do vendedor (`/loja/:slug`)
- [x] Exibir informações do vendedor (nome, foto, biografia, especialidades)
- [x] Mostrar estatísticas públicas (total de vendas, avaliação média)
- [x] Listar todos os produtos publicados do vendedor
- [x] Adicionar link para a loja do vendedor nas páginas de produto
- [x] Permitir personalização do slug na página de configurações
- [x] Validar unicidade do slug
- [x] Implementar SEO-friendly URLs
- [ ] Adicionar botão "Visitar Minha Loja" no dashboard do vendedor


## Sistema de Carrinho de Compras

- [x] Criar tabela de carrinho no banco de dados
- [x] Criar tabela de itens do carrinho
- [x] Implementar adicionar produto ao carrinho
- [x] Implementar remover produto do carrinho
- [ ] Implementar atualizar quantidade no carrinho
- [x] Criar página de carrinho de compras
- [x] Exibir lista de produtos no carrinho
- [x] Calcular total do carrinho
- [x] Implementar checkout de múltiplos produtos
- [x] Adicionar ícone de carrinho no header com contador
- [x] Persistir carrinho entre sessões

## Produtos Gratuitos

- [x] Permitir preço R$ 0,00 na criação de produtos
- [x] Criar categoria especial "Recursos Gratuitos"
- [x] Exibir badge "Grátis" em vez de preço nos cards de produtos gratuitos
- [x] Exibir "Grátis" em vez de "R$ 0,00" na página de detalhes
- [x] Implementar download direto para produtos gratuitos (sem pagamento)
- [ ] Adicionar filtro "Apenas Gratuitos" na busca
- [ ] Criar seção de produtos gratuitos na homepage
- [x] Permitir adicionar produtos gratuitos ao carrinho
- [x] Checkout simplificado para produtos gratuitos (sem pagamento)


## Sistema de Notificações

- [x] Criar tabela de notificações no banco de dados
- [x] Implementar notificação de nova venda para vendedor
- [x] Implementar notificação de nova avaliação para vendedor
- [x] Implementar notificação de resposta do vendedor para comprador
- [x] Implementar notificação de confirmação de compra para comprador
- [x] Criar ícone de notificações no header com contador
- [ ] Criar dropdown de notificações no header
- [x] Criar página de todas as notificações
- [x] Implementar marcar notificação como lida
- [x] Implementar marcar todas como lidas
- [x] Adicionar badge de notificações não lidas
- [x] Implementar exclusão de notificações antigas

## Sistema de Favoritos e Wishlist

- [x] Criar tabela de favoritos no banco de dados
- [x] Implementar adicionar produto aos favoritos
- [x] Implementar remover produto dos favoritos
- [x] Adicionar botão de favoritar na página do produto
- [ ] Adicionar ícone de coração nos cards de produtos
- [x] Criar página de favoritos/wishlist
- [x] Exibir lista de produtos favoritados
- [ ] Implementar notificação quando produto favorito entra em promoção
- [x] Adicionar contador de favoritos no header
- [x] Permitir adicionar ao carrinho direto da wishlist
- [ ] Mostrar status "Já comprado" em produtos favoritados


## Melhorias na Busca

- [ ] Implementar busca fuzzy (tolerante a erros de digitação)
- [ ] Criar sistema de sugestões automáticas (autocomplete)
- [ ] Implementar salvamento de filtros de busca
- [ ] Criar página de filtros salvos
- [ ] Implementar histórico de buscas
- [ ] Adicionar página de histórico de buscas
- [ ] Melhorar relevância dos resultados de busca
- [ ] Adicionar busca por sinônimos

## Dashboard Administrativo

- [x] Criar role de administrador no sistema
- [x] Criar página de dashboard administrativo
- [x] Implementar moderação de produtos (aprovar/rejeitar)
- [x] Criar fila de produtos pendentes de aprovação
- [x] Adicionar campo de status de moderação nos produtos
- [x] Implementar gerenciamento de usuários (listar, editar, suspender)
- [ ] Implementar gerenciamento de vendedores (verificar, promover)
- [x] Criar relatórios de vendas globais do marketplace
- [x] Adicionar configuração de comissão do marketplace
- [ ] Implementar cálculo de comissão nas vendas
- [x] Criar página de configurações administrativas
- [ ] Adicionar logs de ações administrativas


## Busca Inteligente com Histórico e Sugestões

- [x] Implementar salvamento automático de buscas no histórico
- [x] Criar endpoint para buscar sugestões baseadas no histórico
- [x] Implementar autocomplete com sugestões enquanto digita
- [ ] Adicionar fuzzy search para busca por texto mais tolerante (biblioteca instalada)
- [x] Criar interface de buscas salvas
- [x] Permitir salvar busca atual com nome personalizado
- [x] Exibir buscas salvas na página de busca
- [x] Implementar carregamento rápido de busca salva
- [x] Adicionar botão para excluir busca salva
- [x] Mostrar histórico de buscas recentes
- [x] Implementar click em sugestão para executar busca
- [x] Adicionar contador de resultados nas sugestões


## Melhorias de Busca Solicitadas

- [x] Adicionar filtro por avaliação média na busca avançada
- [x] Adicionar barra de busca visível na página inicial
- [x] Implementar redirecionamento da busca da home para página de resultados


## Melhorias no Dashboard Administrativo

- [x] Adicionar gráficos de vendas ao longo do tempo no dashboard admin
- [x] Implementar gerenciamento avançado de vendedores (listar com estatísticas)
- [x] Adicionar relatórios detalhados de vendas por período
- [x] Criar seção de produtos mais vendidos globalmente
- [x] Implementar estatísticas de crescimento de usuários
- [ ] Adicionar filtros e busca na lista de usuários
- [ ] Criar logs de ações administrativas
- [x] Adicionar dashboard de métricas em tempo real (tabs organizadas)
- [ ] Implementar exportação de relatórios em CSV/PDF


## Correções de Bugs

- [x] Corrigir erro de nested anchor tags na página Home (Link dentro de <a>)


## Seção de Perguntas Frequentes (FAQ)

- [x] Visitar Mestre a Mestre para extrair aparência e copy
- [x] Criar página de FAQ com design inspirado no Mestre a Mestre
- [x] Escrever perguntas frequentes relevantes para marketplace educacional
- [x] Adicionar link para FAQ no footer e menu
- [x] Implementar acordeão para perguntas e respostas


## Rebranding para Mestre a Mestre

- [x] Visitar site Mestre a Mestre para extrair informações "Sobre Nós"
- [x] Criar página "Sobre" com conteúdo do Mestre a Mestre
- [ ] Alterar nome do projeto de "Professores Marketplace" para "Mestre a Mestre" (pendente atualização via Settings)
- [x] Atualizar todas as referências de nome no código (usando APP_TITLE dinâmico)
- [ ] Atualizar variáveis de ambiente (VITE_APP_TITLE) - fazer via Settings → General no painel de gerenciamento
- [x] Adicionar link "Sobre" no menu de navegação


## Correções de Bugs Urgentes

- [x] Adicionar procedimento user.getById no backend
- [x] Corrigir nested anchor tags na página ProductDetail
- [x] Garantir que queries não retornem undefined


## Tradução para Português Brasileiro

- [ ] Traduzir interface de login e autenticação
- [ ] Traduzir mensagens de erro e validação
- [ ] Traduzir botões e labels em todas as páginas
- [ ] Traduzir tooltips e mensagens de toast
- [ ] Traduzir placeholders de formulários


## Melhorias de Navegação

- [x] Mover links "Sobre" e "FAQ" do rodapé para a barra de navegação superior

## Tradução Completa para Português (Em Progresso)

- [x] Traduzir AccountSetup.tsx (loading states, buttons)
- [x] Traduzir UploadProduct.tsx (form labels, upload messages, buttons)
- [x] Traduzir Search.tsx (filter labels, buttons, placeholders)
- [x] Traduzir SellerDashboard.tsx (loading states, buttons)
- [x] Traduzir SellerReviews.tsx (buttons, messages)
- [x] Traduzir SellerAnalytics.tsx (loading states)
- [x] Traduzir SellerSettings.tsx (form labels, buttons, error messages)
- [x] Traduzir CreateBundle.tsx (form labels, upload messages)
- [x] Traduzir Cart.tsx (buttons, messages)
- [x] Traduzir Notifications.tsx (loading states, buttons)
- [x] Traduzir Favorites.tsx (loading states, buttons)
- [x] Traduzir AdminDashboard.tsx (loading states, buttons, labels)
- [x] Traduzir ProductDetail.tsx (buttons, messages)
- [x] Traduzir Storefront.tsx (loading states)
- [x] Traduzir BuyerDashboard.tsx (loading states)


## Novas Funcionalidades Solicitadas

- [x] Adicionar filtro "Apenas Produtos Gratuitos" na busca avançada
- [x] Adicionar ícone de coração nos cards de produtos para favoritar
- [x] Implementar cálculo de comissão nas vendas (admin define %, sistema calcula)


## Bugs Reportados

- [x] Corrigir erro na página de criação de produto (rota estava correta: /vendedor/upload)
- [x] Corrigir erro na página de busca avançada (SelectItem com value="" vazio)


## Nova Funcionalidade - Perfil do Usuário

- [x] Criar seção de produtos favoritados na página de perfil do usuário


## Bug Reportado

- [x] Corrigir link "Minha Conta" que não está funcionando (atualizado para /perfil em 4 páginas)


## Melhorias no Formulário de Criação de Produto

- [x] Permitir seleção múltipla de categorias (removido - categorização automática)
- [x] Permitir seleção múltipla de disciplinas (lista BNCC com checkboxes)
- [x] Permitir seleção múltipla de níveis de ensino (lista BNCC com checkboxes)
- [x] Permitir seleção múltipla de anos/séries (lista BNCC com checkboxes, filtrada por nível)
- [x] Transformar tipo de recurso em seletor de lista (dropdown com 10 opções BNCC)
- [x] Remover campo de categoria do formulário de criação de produto


## Atualização da Lógica de Filtragem

- [x] Atualizar lógica de filtragem no backend para suportar múltiplas disciplinas (FIND_IN_SET)
- [x] Atualizar lógica de filtragem no backend para suportar múltiplos níveis de ensino (FIND_IN_SET)
- [x] Atualizar lógica de filtragem no backend para suportar múltiplos anos/séries (FIND_IN_SET)
- [x] Atualizar interface de busca para usar multi-select nos filtros (checkboxes)


- [x] Alterar texto "Busca avançada com filtros BNCC" para "Busca avançada"


## Redesign da Página Inicial

- [x] Analisar mestreamestre.com.br para inspiração
- [x] Criar nova estrutura de hero section com imagem de fundo
- [x] Melhorar textos e copywriting da página inicial ("Compartilhando Saberes, Multiplicando Impactos")
- [x] Adicionar seções de destaque e benefícios (3 cards: Qualidade, Comunidade, Download)


## Página de Onboarding de Vendedores

- [x] Criar página explicativa sobre como se tornar vendedor (/vender)
- [x] Alterar botão CTA na hero section para "Começar a Vender" linkando para /vender
- [x] Adicionar informações sobre benefícios, comissões (15%) e processo de criação de conta


## Melhorias de Layout da Homepage

- [x] Mover barra de categorias para o topo (abaixo do header, sticky)
- [x] Reduzir altura do banner hero de py-24 para py-16 e ajustar espaçamentos


## Seção de Produtos em Destaque

- [x] Adicionar seção de "Produtos em Destaque" abaixo do banner principal
- [x] Implementar carrossel horizontal com navegação por setas (ChevronLeft/Right)
- [x] Exibir produtos com imagem, título, preço, vendas e botão de favorito


## Sistema de Avaliação por Estrelas

- [x] Adicionar exibição de nota média com estrelas nos cards de produtos do carrossel
- [x] Exibir quantidade de avaliações junto com a nota (formato: 4.5 (23))


## Otimização de SEO e Copy

### Fase 1: Meta Tags e Estrutura Básica
- [x] Adicionar meta tags otimizadas na página inicial (title, description, keywords)
- [x] Implementar Schema.org markup para website e busca
- [x] Adicionar Open Graph tags para compartilhamento social (Facebook, Twitter)
- [x] Alterar lang do HTML para pt-BR
- [x] Adicionar Google Fonts (Inter) para tipografia consistente
- [ ] Otimizar alt text de todas as imagens de produtos

### Fase 2: Copy Otimizado
- [x] Hero section já otimizada com copy persuasivo ("Compartilhando Saberes, Multiplicando Impactos")
- [x] Melhorar placeholder da barra de busca com exemplos educativos
- [x] CTAs estratégicos já implementados ("Explorar Produtos", "Começar a Vender")
- [x] Seção de benefícios já existe com copy focado em conversão

### Fase 3: Palavras-Chave Estratégicas
- [ ] Implementar palavras-chave de alta prioridade nos títulos e H1
- [ ] Adicionar palavras-chave long-tail nas descrições
- [ ] Otimizar URLs com slugs amigáveis para SEO


## Otimização da Página de Produto

### Backend - Schema e Upload
- [ ] Adicionar campo para múltiplas imagens de capa no schema de produtos
- [ ] Adicionar campo para arquivo de prévia (preview) no schema
- [ ] Atualizar procedimento de upload para aceitar múltiplas imagens
- [ ] Atualizar procedimento de upload para aceitar arquivo de prévia

### Frontend - Página de Descrição do Produto
- [x] Implementar carrossel de imagens com navegação por setas (ChevronLeft/Right)
- [x] Adicionar thumbnails das imagens abaixo do carrossel principal (clicáveis)
- [x] Exibir todas as categorias selecionadas com badges coloridos (nível, disciplina, tipo, ano/série)
- [x] Adicionar botão de download de prévia (quando disponível)
- [x] Melhorar layout geral com seção de detalhes em grid
- [ ] Adicionar Schema.org Product markup para SEO

### Frontend - Página de Upload de Produto
- [ ] Adicionar campo para upload de múltiplas imagens de capa
- [ ] Adicionar campo para upload de arquivo de prévia
- [ ] Atualizar preview das imagens antes do upload


## Melhorias de Formatação
- [x] Melhorar formatação do campo "Formato" (fileType) para exibir nomes legíveis (PDF, Word, PowerPoint, etc.)
- [x] Melhorar formatação do campo "Tipo de Recurso" (resourceType) usando labels BNCC
- [x] Melhorar formatação de Nível de Ensino, Disciplina e Ano/Série usando labels BNCC

- [x] Modificar campo "Formato" para exibir múltiplos formatos com badges coloridos (indigo)


## Botão de Pré-visualização
- [x] Adicionar botão "Pré-visualizar" nos cards de produtos (carousel homepage)
- [x] Criar modal de pré-visualização com iframe para PDFs e outros arquivos
- [x] Exibir mensagem quando prévia não está disponível
- [x] Botões "Fechar" e "Ver Detalhes Completos" no modal
- [ ] Adicionar botão de pré-visualização na página de busca


## Redesign Completo da Página de Produto (Inspirado em TPT)

### Layout Principal
- [ ] Dividir em 2 colunas: imagens à esquerda, info à direita
- [ ] Lado esquerdo: carrossel de imagens com thumbnails
- [ ] Lado direito: título, rating, vendedor, botão seguir, preço, adicionar ao carrinho, favoritos

### Seção de Tags e Detalhes
- [ ] Tags do produto (nível, disciplina, tipo, ano/série)
- [ ] Competências BNCC selecionadas
- [ ] Formato e número de páginas

### Descrição do Produto
- [ ] Seção dedicada para descrição completa escrita pelo vendedor

### Seção de Reviews Avançada
- [ ] Score total com média e quantidade
- [ ] Gráfico de distribuição por nota (5 estrelas até 1 estrela)
- [ ] Filtro por quantidade de estrelas
- [ ] Ordenação (mais recentes, mais antigas, mais úteis)
- [ ] Lista de reviews com avatar, nome, data, nota e comentário

## Correções Urgentes

- [x] Adicionar link para página de criar produto no dashboard do vendedor
- [x] Verificar se a rota /vendedor/criar-produto existe e está registrada
- [x] Garantir que vendedores possam acessar facilmente o formulário de upload

- [x] Atualizar nome do projeto de "Professores Marketplace" para "Mestre a Mestre"
- [x] Atualizar domínio para mestreamestre.com.br em todos os textos
- [x] Verificar e atualizar variáveis de ambiente (VITE_APP_TITLE)

## Melhorias de UI e Consistência

- [x] Criar componente de header reutilizável com barra de navegação e categorias
- [ ] Aplicar header consistente em todas as páginas internas (componente criado, pronto para usar)
- [x] Converter tipo de recurso de dropdown para checkboxes multi-select na busca
- [x] Converter tipo de recurso de dropdown para checkboxes multi-select no upload
- [x] Reorganizar layout da página de produto com detalhes à direita do preço

- [x] Aplicar SiteHeader em Search.tsx
- [x] Aplicar SiteHeader em ProductDetail.tsx
- [x] Aplicar SiteHeader em Cart.tsx
- [x] Aplicar SiteHeader em Favorites.tsx
- [x] Aplicar SiteHeader em Notifications.tsx
- [x] Aplicar SiteHeader em BuyerDashboard.tsx
- [x] Aplicar SiteHeader em UserProfile.tsx
- [x] Remover headers duplicados dessas páginas


## Redesign da Página de Produto (estilo TPT)

### Database Schema
- [x] Adicio- [x] Adicionar campo `tags` (TEXT) na tabela products
- [x] Adicionar campo `coverImages` (JSON array) para múltiplas imagens (já existia)
- [x] Adicionar campo `hasAnswerKey` (BOOLEAN) para indicar se tem gabarito
- [x] Adicionar campo `mainImageIndex` (INT) para indicar imagem principal
- [x] Criar tabela `follows` (userId, sellerId, createdAt)
- [x] Adicionar campo `followerCount` na tabela userss

### Upload de Produto
- [x] Implementar upload de múltiplas imagens (até 5)
- [x] Permitir selecionar imagem principal
- [x] Adicionar campo de tags (input com chips)
- [ ] Melhorar opções de formato de arquivo (formatos já suportados: PDF, DOC, DOCX, PPT, PPTX)
- [x] Adicionar checkbox "Inclui Gabarito"
- [ ] Contar páginas automaticamente do PDF ou permitir input manual (campo manual já existe)

### Página de Produto
NOTA: Layout = Topo (2 colunas: galeria+sidebar) → Descrição (largura completa) → Avaliações (largura completa)
- [x] Implementar galeria vertical de imagens à esquerda
- [x] Adicionar botão "Ver Amostra" abaixo da imagem principal
- [x] Reorganizar sidebar direita com título destacado
- [x] Adicionar seção de informações do vendedor (avatar, nome, seguir, seguidores)
- [x] Implementar sistema de abas "Detalhes" e "O que está incluído"
- [x] Formatar detalhes em tabela limpa
- [x] Mostrar tags do produto
- [x] Adicionar botão "Seguir" vendedor (UI pronta, backend pendente)

### Sistema de Seguir
- [ ] Criar endpoint para seguir/deixar de seguir vendedor
- [ ] Mostrar contagem de seguidores
- [ ] Atualizar contagem em tempo real

- [x] Adicionar seção "Competências e Habilidades" na aba Detalhes da página de produto
- [x] Exibir competências BNCC selecionadas entre Disciplina e Tags

- [x] Trocar "Formato" por "Tipo de Recurso" na página de produto
- [x] Adicionar seleção de Competências e Habilidades BNCC no formulário de criação

- [x] Expandir formatos aceitos no upload de produto para incluir Excel, ZIP, RAR e imagens

- [x] Corrigir exibição de informações do vendedor na página de produto
- [x] Adicionar informações do vendedor nos cards de produto na homepage

- [x] Criar página pública de perfil do vendedor (/loja/[slug])
- [x] Exibir informações do vendedor (avatar, nome, bio, especialidades, seguidores)
- [x] Listar todos os produtos do vendedor
- [x] Adicionar estatísticas do vendedor (total de produtos, avaliação média)
- [x] Tornar nome do vendedor clicável em todos os lugares

- [x] Corrigir erro de SQL GROUP BY na query getPublishedProducts

- [x] Adicionar avatar do vendedor ao lado do nome nos cards de produto

- [x] Ajustar layout da página do vendedor: título da loja ao lado da imagem

- [x] Corrigir tags <a> aninhadas na homepage (card de produto)

- [ ] Criar repositório no GitHub
- [ ] Fazer push do código atual para o GitHub
