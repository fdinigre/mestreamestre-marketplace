# Guia do Professores Marketplace

## Informações Básicas

**Propósito:** Compre e venda recursos educacionais digitais criados por professores brasileiros. Encontre atividades, planos de aula, jogos educativos e materiais didáticos.

**Acesso:** Público para navegação. Login necessário para comprar ou vender.

## Powered by Manus

O Professores Marketplace é construído com tecnologias modernas e escaláveis que garantem uma experiência rápida e confiável.

**Stack Tecnológica:** Frontend desenvolvido em React 19 com TypeScript e Tailwind CSS 4, proporcionando uma interface moderna e responsiva. Backend construído com Express 4 e tRPC 11 para comunicação type-safe entre cliente e servidor. Banco de dados MySQL/TiDB gerenciado com Drizzle ORM para consultas eficientes e seguras.

**Autenticação:** Sistema de autenticação OAuth integrado com Manus, permitindo login seguro e gerenciamento de sessões. Suporte para diferentes tipos de conta (comprador, vendedor ou ambos).

**Armazenamento:** Arquivos digitais armazenados em S3 com URLs seguras e acesso controlado. Sistema de upload otimizado para PDFs, documentos e materiais educacionais.

**Deployment:** Infraestrutura auto-escalável com CDN global, garantindo acesso rápido de qualquer região do Brasil. Monitoramento contínuo e atualizações automáticas.

## Usando Seu Website

O Professores Marketplace oferece uma experiência completa para compradores e vendedores de recursos educacionais.

### Para Compradores

Após fazer login, clique em "Configurar Conta" para selecionar o tipo "Comprador". Na página inicial, navegue pelas categorias como Alfabetização, Matemática, Ciências e outras disciplinas. Clique em qualquer produto para ver detalhes completos, incluindo descrição, número de páginas, nível de ensino e avaliações de outros professores. Use o botão "Comprar Agora" para adquirir o recurso. Após a compra, acesse "Minhas Compras" no menu superior para visualizar todos os materiais adquiridos. Clique em "Baixar" para fazer download dos arquivos em formato PDF, DOC ou outros formatos disponíveis.

### Para Vendedores

Configure sua conta como "Vendedor" ou "Ambos" na página de configuração. Acesse "Minha Loja" no menu superior para ver seu dashboard com estatísticas de vendas, receita total e produtos publicados. Clique em "Adicionar Produto" para criar um novo recurso. Preencha o formulário com título, descrição detalhada, preço em reais, categoria, nível de ensino e disciplina. Faça upload da imagem de capa (recomendado 800x600px) e do arquivo do produto (PDF, DOC, PPT ou ZIP). Escolha entre salvar como rascunho ou publicar imediatamente. Acompanhe suas vendas e visualizações no dashboard. Edite produtos existentes clicando em "Editar" na lista de produtos.

### Navegação e Busca

Use a barra de categorias na página inicial para filtrar recursos por disciplina ou nível de ensino. Visualize produtos em destaque na grade principal com imagens, títulos, preços e número de vendas. Clique em qualquer card de produto para ver detalhes completos antes de comprar.

## Gerenciando Seu Website

Use os painéis de gerenciamento da interface Manus para configurar e monitorar seu marketplace.

### Configurações Gerais

Acesse "Settings → General" para personalizar o nome e logo do marketplace. Modifique as variáveis VITE_APP_TITLE e VITE_APP_LOGO para refletir sua marca.

### Banco de Dados

Abra "Database" para visualizar e gerenciar dados de produtos, usuários, compras e avaliações. Use a interface CRUD para adicionar, editar ou remover registros. Acesse informações de conexão no canto inferior esquerdo (lembre-se de habilitar SSL).

### Dashboard e Analytics

Monitore o desempenho do marketplace em "Dashboard". Visualize estatísticas de visitantes únicos (UV) e visualizações de página (PV). Configure a visibilidade do site e acompanhe métricas de crescimento.

### Domínios Personalizados

Em "Settings → Domains", modifique o prefixo do domínio auto-gerado (xxx.manus.space) ou conecte um domínio personalizado para dar identidade profissional ao seu marketplace.

## Próximos Passos

Converse com a IA Manus a qualquer momento para solicitar alterações ou adicionar funcionalidades. Você pode pedir para implementar sistema de pagamento integrado, adicionar filtros avançados de busca, criar sistema de avaliações com comentários, ou personalizar o design e cores do marketplace.

Comece adicionando seus primeiros produtos como vendedor ou explore os recursos disponíveis como comprador. O marketplace está pronto para conectar professores e facilitar o compartilhamento de materiais educacionais de qualidade!
