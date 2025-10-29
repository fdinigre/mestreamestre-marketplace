import { drizzle } from "drizzle-orm/mysql2";
import { categories, products, users, purchases, reviews } from "../drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

async function seed() {
  console.log("🌱 Starting seed...");

  // Create sample sellers
  const sellers = [
    {
      openId: "seller1_openid",
      name: "Professora Maria Silva",
      email: "maria.silva@email.com",
      accountType: "seller" as const,
      storeName: "Materiais da Profa Maria",
      bio: "Professora de Português com 15 anos de experiência. Especializada em alfabetização e letramento para os anos iniciais do Ensino Fundamental.",
      specialties: JSON.stringify(["Alfabetização", "Língua Portuguesa", "Produção de Texto"]),
      profileImageUrl: "https://i.pravatar.cc/300?img=1",
    },
    {
      openId: "seller2_openid",
      name: "Professor João Santos",
      email: "joao.santos@email.com",
      accountType: "seller" as const,
      storeName: "Matemática Divertida",
      bio: "Professor de Matemática apaixonado por tornar os números divertidos! Crio jogos e atividades lúdicas para Ensino Fundamental II e Médio.",
      specialties: JSON.stringify(["Matemática", "Jogos Educativos", "Resolução de Problemas"]),
      profileImageUrl: "https://i.pravatar.cc/300?img=12",
    },
    {
      openId: "seller3_openid",
      name: "Professora Ana Costa",
      email: "ana.costa@email.com",
      accountType: "seller" as const,
      storeName: "Ciências para Todos",
      bio: "Bióloga e professora de Ciências. Adoro criar experimentos práticos e materiais visuais para facilitar o aprendizado científico.",
      specialties: JSON.stringify(["Ciências", "Biologia", "Experimentos"]),
      profileImageUrl: "https://i.pravatar.cc/300?img=5",
    },
  ];

  console.log("Creating sellers...");
  const insertedSellers = await Promise.all(
    sellers.map(async (seller) => {
      const result = await db.insert(users).values(seller);
      return { ...seller, id: Number(result[0].insertId) };
    })
  );

  // Create sample buyers
  const buyers = [
    {
      openId: "buyer1_openid",
      name: "Carla Oliveira",
      email: "carla.oliveira@email.com",
      accountType: "buyer" as const,
    },
    {
      openId: "buyer2_openid",
      name: "Pedro Almeida",
      email: "pedro.almeida@email.com",
      accountType: "buyer" as const,
    },
    {
      openId: "buyer3_openid",
      name: "Juliana Ferreira",
      email: "juliana.ferreira@email.com",
      accountType: "buyer" as const,
    },
  ];

  console.log("Creating buyers...");
  const insertedBuyers = await Promise.all(
    buyers.map(async (buyer) => {
      const result = await db.insert(users).values(buyer);
      return { ...buyer, id: Number(result[0].insertId) };
    })
  );

  // Get categories
  const allCategories = await db.select().from(categories);

  // Create sample products
  const sampleProducts = [
    {
      sellerId: insertedSellers[0].id,
      title: "Atividades de Alfabetização - Sílabas Simples",
      description: "Conjunto completo com 50 atividades para trabalhar sílabas simples. Inclui exercícios de leitura, escrita, recorte e colagem. Material colorido e atrativo para crianças em fase de alfabetização. Ideal para 1º e 2º ano do Ensino Fundamental.",
      price: 1500, // R$ 15.00
      categoryId: allCategories.find(c => c.name === "Alfabetização")?.id || 1,
      gradeLevel: "fundamental1",
      specificGrade: "1ano",
      subject: "Português",
      resourceType: "Atividades",
      bnccCompetencies: JSON.stringify(["Competência 1", "Competência 4"]),
      themes: JSON.stringify(["Alfabetização", "Leitura e Escrita"]),
      coverImageUrl: "https://picsum.photos/seed/product1/800/600",
      fileUrl: "https://example.com/files/alfabetizacao.pdf",
      fileKey: "products/alfabetizacao-silabas.pdf",
      fileType: "PDF",
      status: "published",
      salesCount: 45,
      viewCount: 320,
    },
    {
      sellerId: insertedSellers[0].id,
      title: "Plano de Aula - Produção de Texto Narrativo",
      description: "Plano de aula completo para trabalhar produção de texto narrativo com alunos do 4º e 5º ano. Inclui objetivos, metodologia, atividades práticas e avaliação. Alinhado com a BNCC.",
      price: 2000, // R$ 20.00
      categoryId: allCategories.find(c => c.name === "Ensino Fundamental I")?.id || 1,
      gradeLevel: "fundamental1",
      specificGrade: "4ano",
      subject: "Português",
      resourceType: "Planos de Aula",
      bnccCompetencies: JSON.stringify(["Competência 1", "Competência 7"]),
      themes: JSON.stringify(["Produção de Texto", "Criatividade"]),
      coverImageUrl: "https://picsum.photos/seed/product2/800/600",
      fileUrl: "https://example.com/files/plano-texto.pdf",
      fileKey: "products/plano-texto-narrativo.pdf",
      fileType: "PDF",
      status: "published",
      salesCount: 28,
      viewCount: 180,
    },
    {
      sellerId: insertedSellers[1].id,
      title: "Jogo de Matemática - Tabuada Divertida",
      description: "Jogo de cartas para praticar tabuada de forma lúdica e divertida. Pode ser usado em sala de aula ou em casa. Inclui instruções detalhadas e variações de jogos. Para alunos do 3º ao 5º ano.",
      price: 1200, // R$ 12.00
      categoryId: allCategories.find(c => c.name === "Ensino Fundamental I")?.id || 1,
      gradeLevel: "fundamental1",
      specificGrade: "3ano",
      subject: "Matemática",
      resourceType: "Jogos",
      bnccCompetencies: JSON.stringify(["Competência 2", "Competência 5"]),
      themes: JSON.stringify(["Multiplicação", "Jogos Educativos"]),
      coverImageUrl: "https://picsum.photos/seed/product3/800/600",
      fileUrl: "https://example.com/files/jogo-tabuada.pdf",
      fileKey: "products/jogo-tabuada.pdf",
      fileType: "PDF",
      status: "published",
      salesCount: 67,
      viewCount: 450,
    },
    {
      sellerId: insertedSellers[1].id,
      title: "Atividades de Geometria - Formas e Sólidos",
      description: "Material completo sobre geometria espacial e plana. Inclui atividades práticas, moldes para montar sólidos geométricos e exercícios de fixação. Perfeito para 6º e 7º ano.",
      price: 1800, // R$ 18.00
      categoryId: allCategories.find(c => c.name === "Ensino Fundamental II")?.id || 1,
      gradeLevel: "fundamental2",
      specificGrade: "6ano",
      subject: "Matemática",
      resourceType: "Atividades",
      bnccCompetencies: JSON.stringify(["Competência 2", "Competência 4"]),
      themes: JSON.stringify(["Geometria", "Raciocínio Espacial"]),
      coverImageUrl: "https://picsum.photos/seed/product4/800/600",
      fileUrl: "https://example.com/files/geometria.pdf",
      fileKey: "products/geometria-formas.pdf",
      fileType: "PDF",
      status: "published",
      salesCount: 34,
      viewCount: 210,
    },
    {
      sellerId: insertedSellers[2].id,
      title: "Experimentos de Ciências - Ciclo da Água",
      description: "Roteiro completo de experimentos práticos sobre o ciclo da água. Inclui lista de materiais, passo a passo ilustrado e questões para discussão. Ideal para 5º ano.",
      price: 1500, // R$ 15.00
      categoryId: allCategories.find(c => c.name === "Ciências")?.id || 1,
      gradeLevel: "fundamental1",
      specificGrade: "5ano",
      subject: "Ciências",
      resourceType: "Atividades",
      bnccCompetencies: JSON.stringify(["Competência 2", "Competência 6"]),
      themes: JSON.stringify(["Meio Ambiente", "Experimentos"]),
      coverImageUrl: "https://picsum.photos/seed/product5/800/600",
      fileUrl: "https://example.com/files/ciclo-agua.pdf",
      fileKey: "products/ciclo-agua.pdf",
      fileType: "PDF",
      status: "published",
      salesCount: 52,
      viewCount: 380,
    },
    {
      sellerId: insertedSellers[2].id,
      title: "Caderno de Atividades - Corpo Humano",
      description: "Caderno com 30 atividades sobre o corpo humano. Inclui sistemas, órgãos, saúde e higiene. Material colorido com ilustrações didáticas. Para 4º e 5º ano.",
      price: 2200, // R$ 22.00
      categoryId: allCategories.find(c => c.name === "Ciências")?.id || 1,
      gradeLevel: "fundamental1",
      specificGrade: "4ano",
      subject: "Ciências",
      resourceType: "Atividades",
      bnccCompetencies: JSON.stringify(["Competência 8", "Competência 10"]),
      themes: JSON.stringify(["Saúde", "Corpo Humano"]),
      coverImageUrl: "https://picsum.photos/seed/product6/800/600",
      fileUrl: "https://example.com/files/corpo-humano.pdf",
      fileKey: "products/corpo-humano.pdf",
      fileType: "PDF",
      status: "published",
      salesCount: 41,
      viewCount: 290,
    },
  ];

  console.log("Creating products...");
  const insertedProducts = await Promise.all(
    sampleProducts.map(async (product) => {
      const result = await db.insert(products).values(product);
      return { ...product, id: Number(result[0].insertId) };
    })
  );

  // Create sample purchases
  const samplePurchases = [];
  for (const buyer of insertedBuyers) {
    // Each buyer purchases 2-3 random products
    const numPurchases = Math.floor(Math.random() * 2) + 2;
    const shuffled = [...insertedProducts].sort(() => 0.5 - Math.random());
    const selectedProducts = shuffled.slice(0, numPurchases);

    for (const product of selectedProducts) {
      samplePurchases.push({
        buyerId: buyer.id,
        productId: product.id,
        sellerId: product.sellerId,
        amount: product.price,
        status: "completed" as const,
        purchasedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random date in last 30 days
      });
    }
  }

  console.log("Creating purchases...");
  const insertedPurchases = await Promise.all(
    samplePurchases.map(async (purchase) => {
      const result = await db.insert(purchases).values(purchase);
      return { ...purchase, id: Number(result[0].insertId) };
    })
  );

  // Create sample reviews
  const sampleReviews = [];
  for (const purchase of insertedPurchases) {
    // 70% chance of having a review
    if (Math.random() < 0.7) {
      const rating = Math.floor(Math.random() * 2) + 4; // 4 or 5 stars mostly
      const comments = [
        "Material excelente! Muito bem elaborado e os alunos adoraram.",
        "Ótimo recurso, facilitou muito minha aula. Recomendo!",
        "Conteúdo de qualidade, vale muito a pena!",
        "Superou minhas expectativas. Material completo e bem organizado.",
        "Muito bom! Os exercícios são variados e adequados para a faixa etária.",
        "Adorei! Material prático e fácil de aplicar em sala de aula.",
      ];

      const sellerResponses = [
        "Muito obrigada pelo feedback! Fico feliz que tenha gostado do material. 😊",
        "Que bom saber que foi útil para sua aula! Obrigada pela avaliação!",
        "Agradeço imensamente pelo comentário! Sucesso nas suas aulas! 🎓",
        "Fico muito feliz em poder contribuir com seu trabalho! Obrigada! ❤️",
      ];

      const hasSellerResponse = Math.random() < 0.6; // 60% have seller response

      sampleReviews.push({
        productId: purchase.productId,
        buyerId: purchase.buyerId,
        rating,
        comment: comments[Math.floor(Math.random() * comments.length)],
        sellerResponse: hasSellerResponse ? sellerResponses[Math.floor(Math.random() * sellerResponses.length)] : null,
        sellerRespondedAt: hasSellerResponse ? new Date(purchase.purchasedAt.getTime() + Math.random() * 5 * 24 * 60 * 60 * 1000) : null,
        createdAt: new Date(purchase.purchasedAt.getTime() + Math.random() * 3 * 24 * 60 * 60 * 1000), // Review 0-3 days after purchase
      });
    }
  }

  console.log("Creating reviews...");
  await Promise.all(
    sampleReviews.map((review) => db.insert(reviews).values(review))
  );

  console.log("✅ Seed completed successfully!");
  console.log(`Created ${insertedSellers.length} sellers`);
  console.log(`Created ${insertedBuyers.length} buyers`);
  console.log(`Created ${insertedProducts.length} products`);
  console.log(`Created ${insertedPurchases.length} purchases`);
  console.log(`Created ${sampleReviews.length} reviews`);

  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Seed failed:", error);
  process.exit(1);
});
