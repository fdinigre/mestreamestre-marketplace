import { drizzle } from "drizzle-orm/mysql2";
import { users, products } from "../drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

async function createTestSeller() {
  console.log("Creating test seller with storefront and products...");

  // Create test seller user
  const testSeller = await db.insert(users).values({
    openId: "test-seller-001",
    name: "Maria Silva",
    email: "maria.silva@teste.com",
    loginMethod: "test",
    role: "user",
    accountType: "seller",
    profileImageUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
    bio: "Professora de Português com 15 anos de experiência em alfabetização e letramento. Apaixonada por criar materiais que tornam o aprendizado divertido e significativo para crianças.",
    specialties: "Alfabetização, Letramento, Língua Portuguesa, Educação Infantil",
    storeName: "Loja da Professora Maria",
    storefrontSlug: "prof-maria-silva",
  });

  console.log("Test seller created:", testSeller);

  // Create published products for the test seller
  const testProducts = [
    {
      title: "Atividades de Alfabetização - Família Silábica",
      description: "Conjunto completo de atividades para trabalhar todas as famílias silábicas. Inclui exercícios de identificação, escrita, leitura e interpretação. Material colorido e ilustrado para engajar os alunos. Ideal para crianças em fase de alfabetização.",
      price: 1500, // R$ 15,00
      categoryId: 1, // Alfabetização
      sellerId: 2, // Will be the ID of the test seller
      imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500",
      fileUrl: "https://example.com/files/alfabetizacao-silabica.pdf",
      fileKey: "test/alfabetizacao-silabica.pdf",
      fileName: "alfabetizacao-silabica.pdf",
      fileSize: 2500000,
      fileType: "application/pdf",
      previewUrl: "https://example.com/preview/alfabetizacao-silabica-preview.pdf",
      previewKey: "test/alfabetizacao-silabica-preview.pdf",
      subject: "Português",
      gradeLevel: "fundamental_1",
      specificGrade: "1º ano",
      resourceType: "atividades",
      bnccCompetencies: JSON.stringify(["competencia_2", "competencia_4"]),
      experienceFields: JSON.stringify([]),
      themes: JSON.stringify(["alfabetizacao"]),
      status: "published",
      views: 145,
      salesCount: 23,
    },
    {
      title: "Plano de Aula - Interpretação de Texto",
      description: "Plano de aula completo para trabalhar interpretação de texto com alunos do 3º ano. Inclui texto base, questões de múltipla escolha, questões dissertativas e gabarito comentado. Alinhado com a BNCC.",
      price: 1200, // R$ 12,00
      categoryId: 3, // Avaliações
      sellerId: 2,
      imageUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=500",
      fileUrl: "https://example.com/files/interpretacao-texto.pdf",
      fileKey: "test/interpretacao-texto.pdf",
      fileName: "interpretacao-texto.pdf",
      fileSize: 1800000,
      fileType: "application/pdf",
      previewUrl: "https://example.com/preview/interpretacao-texto-preview.pdf",
      previewKey: "test/interpretacao-texto-preview.pdf",
      subject: "Português",
      gradeLevel: "fundamental_1",
      specificGrade: "3º ano",
      resourceType: "planos_aula",
      bnccCompetencies: JSON.stringify(["competencia_1", "competencia_4"]),
      experienceFields: JSON.stringify([]),
      themes: JSON.stringify(["leitura"]),
      status: "published",
      views: 89,
      salesCount: 15,
    },
    {
      title: "Jogo Educativo - Bingo das Sílabas",
      description: "Jogo de bingo para trabalhar consciência fonológica e reconhecimento de sílabas. Contém 30 cartelas diferentes, fichas para sorteio e instruções de uso. Material pronto para imprimir e plastificar. Diversão garantida na sala de aula!",
      price: 0, // GRÁTIS
      categoryId: 18, // Recursos Gratuitos
      sellerId: 2,
      imageUrl: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=500",
      fileUrl: "https://example.com/files/bingo-silabas.pdf",
      fileKey: "test/bingo-silabas.pdf",
      fileName: "bingo-silabas.pdf",
      fileSize: 3200000,
      fileType: "application/pdf",
      previewUrl: "https://example.com/preview/bingo-silabas-preview.pdf",
      previewKey: "test/bingo-silabas-preview.pdf",
      subject: "Português",
      gradeLevel: "fundamental_1",
      specificGrade: "1º ano",
      resourceType: "jogos",
      bnccCompetencies: JSON.stringify(["competencia_2"]),
      experienceFields: JSON.stringify([]),
      themes: JSON.stringify(["alfabetizacao", "jogos_educativos"]),
      status: "published",
      views: 312,
      salesCount: 87,
    },
    {
      title: "Caderno de Caligrafia - Letra Cursiva",
      description: "Caderno completo para prática de caligrafia com letra cursiva. Contém o alfabeto completo, palavras e frases para treino. Linhas guia para auxiliar na escrita. Excelente para desenvolver coordenação motora fina e capricho na escrita.",
      price: 1800, // R$ 18,00
      categoryId: 1, // Alfabetização
      sellerId: 2,
      imageUrl: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=500",
      fileUrl: "https://example.com/files/caligrafia-cursiva.pdf",
      fileKey: "test/caligrafia-cursiva.pdf",
      fileName: "caligrafia-cursiva.pdf",
      fileSize: 4100000,
      fileType: "application/pdf",
      previewUrl: "https://example.com/preview/caligrafia-cursiva-preview.pdf",
      previewKey: "test/caligrafia-cursiva-preview.pdf",
      subject: "Português",
      gradeLevel: "fundamental_1",
      specificGrade: "2º ano",
      resourceType: "atividades",
      bnccCompetencies: JSON.stringify(["competencia_2"]),
      experienceFields: JSON.stringify([]),
      themes: JSON.stringify(["escrita"]),
      status: "published",
      views: 201,
      salesCount: 34,
    },
    {
      title: "Avaliação Diagnóstica - Matemática 4º Ano",
      description: "Avaliação diagnóstica completa de matemática para início do ano letivo. Cobre todos os conteúdos esperados: operações básicas, problemas, geometria e medidas. Inclui gabarito e tabela de habilidades avaliadas.",
      price: 1000, // R$ 10,00
      categoryId: 3, // Avaliações
      sellerId: 2,
      imageUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=500",
      fileUrl: "https://example.com/files/avaliacao-matematica-4ano.pdf",
      fileKey: "test/avaliacao-matematica-4ano.pdf",
      fileName: "avaliacao-matematica-4ano.pdf",
      fileSize: 1500000,
      fileType: "application/pdf",
      previewUrl: "https://example.com/preview/avaliacao-matematica-4ano-preview.pdf",
      previewKey: "test/avaliacao-matematica-4ano-preview.pdf",
      subject: "Matemática",
      gradeLevel: "fundamental_1",
      specificGrade: "4º ano",
      resourceType: "avaliacoes",
      bnccCompetencies: JSON.stringify(["competencia_3"]),
      experienceFields: JSON.stringify([]),
      themes: JSON.stringify(["matematica"]),
      status: "published",
      views: 167,
      salesCount: 28,
    },
  ];

  for (const product of testProducts) {
    await db.insert(products).values(product);
    console.log(`Product created: ${product.title}`);
  }

  console.log("\n✅ Test seller created successfully!");
  console.log("Seller name: Maria Silva");
  console.log("Storefront URL: /loja/prof-maria-silva");
  console.log(`Products created: ${testProducts.length} (all published)`);
  console.log("\nYou can now:");
  console.log("1. Visit the homepage to see products");
  console.log("2. Visit /loja/prof-maria-silva to see the seller's storefront");
  console.log("3. Click on any product to see details");
}

createTestSeller()
  .then(() => {
    console.log("\nScript completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Error creating test seller:", error);
    process.exit(1);
  });
