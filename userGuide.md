# Guia do Professores Marketplace

## Informações Básicas

**Propósito:** Compre e venda recursos educacionais digitais criados por professores brasileiros. Encontre atividades, planos de aula, jogos educativos e materiais didáticos alinhados com a BNCC.

**Acesso:** Público para navegação e busca. Login necessário para comprar, vender ou avaliar recursos.

## Powered by Manus

O Professores Marketplace é construído com tecnologias modernas e escaláveis que garantem uma experiência rápida e confiável.

**Stack Tecnológica:** Frontend desenvolvido em React 19 com TypeScript e Tailwind CSS 4, proporcionando uma interface moderna e responsiva. Backend construído com Express 4 e tRPC 11 para comunicação type-safe entre cliente e servidor. Banco de dados MySQL/TiDB gerenciado com Drizzle ORM para consultas eficientes e seguras. Visualização de dados com Recharts para gráficos interativos de analytics.

**Autenticação:** Sistema de autenticação OAuth integrado com Manus, permitindo login seguro e gerenciamento de sessões. Suporte para diferentes tipos de conta (comprador, vendedor ou ambos).

**Armazenamento:** Arquivos digitais armazenados em S3 com URLs seguras e acesso controlado. Sistema de upload otimizado para PDFs, documentos e materiais educacionais.

**Deployment:** Infraestrutura auto-escalável com CDN global, garantindo acesso rápido de qualquer região do Brasil. Monitoramento contínuo e atualizações automáticas.

## Usando Seu Website

O Professores Marketplace oferece uma experiência completa para compradores e vendedores de recursos educacionais.

### Busca Avançada com Filtros BNCC

Clique em "Buscar" no menu superior para acessar a busca avançada. Digite palavras-chave na barra de pesquisa para encontrar recursos específicos. Use os filtros no painel lateral para refinar sua busca por Nível de Ensino, Ano/Série específico, Disciplina, Tipo de Recurso e Faixa de Preço. Expanda "Competências BNCC" para selecionar as 10 competências gerais da Base Nacional Comum Curricular. Para Educação Infantil, filtre por Campos de Experiência. Escolha Temas Transversais como Alfabetização ou Educação Ambiental. Use o menu de ordenação para classificar por "Mais Recentes", "Mais Vendidos", "Menor Preço" ou "Maior Preço".

### Sistema de Avaliações

Após comprar um recurso, você pode avaliá-lo para ajudar outros professores. Acesse a página do produto e role até a seção de avaliação. Selecione de 1 a 5 estrelas e escreva um comentário opcional sobre sua experiência. Clique em "Enviar Avaliação" para publicar. Você só pode avaliar produtos que comprou e apenas uma vez por produto. Veja a média de avaliações e comentários de outros professores, incluindo respostas dos vendedores, na página de cada recurso.

### Para Compradores

Após fazer login, clique em "Configurar Conta" para selecionar o tipo "Comprador". Na página inicial, navegue pelas categorias ou use a busca avançada para encontrar recursos específicos. Clique em qualquer produto para ver detalhes completos, incluindo descrição, avaliações de outros professores e respostas dos vendedores. Use o botão "Comprar Agora" para adquirir o recurso. Após a compra, acesse "Minhas Compras" no menu superior para visualizar todos os materiais adquiridos. Clique em "Baixar" para fazer download dos arquivos sempre que precisar.

### Para Vendedores

Configure sua conta como "Vendedor" ou "Ambos" na página de configuração. Acesse "Minha Loja" no menu superior para ver seu dashboard com estatísticas de vendas, receita total e produtos publicados. Clique em "Adicionar Produto" para criar um novo recurso. Preencha o formulário com título, descrição detalhada, preço em reais, categoria, nível de ensino e disciplina. Faça upload da imagem de capa e do arquivo do produto. Escolha entre salvar como rascunho ou publicar imediatamente.

### Analytics de Vendas para Vendedores

No dashboard do vendedor, clique em "Analytics" para acessar relatórios detalhados de desempenho. Selecione o período de análise (últimas 24 horas, última semana, último mês ou todo período) no menu superior direito. Visualize Total de Vendas e Receita Total em cards destacados. O gráfico de linha mostra vendas e receita ao longo dos últimos 30 dias, permitindo identificar tendências e picos de vendas. A seção "Produtos Mais Vendidos" exibe um ranking dos seus produtos por número de vendas e receita gerada. A seção "Taxa de Conversão" mostra quantas visualizações cada produto recebe versus quantas vendas efetiva, ajudando a identificar produtos com boa descrição e precificação.

### Personalização da Loja

No dashboard do vendedor, clique em "Configurações" para personalizar o perfil público da sua loja. Digite um "Nome da Loja" atrativo que represente sua marca. Cole a URL de uma foto de perfil hospedada online para dar identidade visual à sua loja. Escreva uma "Biografia" de até 2000 caracteres contando sobre sua experiência como educador e o que torna seus materiais especiais. Adicione "Especialidades" como Alfabetização, Matemática ou Jogos Educativos para ajudar compradores a entender suas áreas de expertise. Clique em "Salvar Alterações" para atualizar seu perfil. Essas informações serão exibidas publicamente para os compradores.

### Gerenciamento de Avaliações para Vendedores

No dashboard do vendedor, clique em "Avaliações" para acessar o painel de gerenciamento. Você verá três estatísticas principais: Total de Avaliações recebidas, Média de Avaliação geral dos seus produtos e quantidade de avaliações Sem Resposta. A lista mostra todas as avaliações organizadas por produto, com badges coloridos indicando status. Para responder uma avaliação, clique em "Responder Avaliação", escreva sua mensagem e clique em "Enviar Resposta". Suas respostas aparecem publicamente na página do produto com destaque visual, mostrando seu comprometimento com o atendimento aos clientes.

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

Converse com a IA Manus a qualquer momento para solicitar alterações ou adicionar funcionalidades. Você pode pedir para implementar sistema de pagamento integrado, adicionar mais filtros, personalizar o design ou qualquer outra melhoria.

Comece adicionando seus primeiros produtos como vendedor, personalize sua loja com foto e biografia, acompanhe suas vendas no Analytics, responda às avaliações para construir confiança, ou explore os recursos disponíveis como comprador usando os filtros BNCC!
