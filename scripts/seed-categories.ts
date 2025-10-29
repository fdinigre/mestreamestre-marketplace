import { drizzle } from "drizzle-orm/mysql2";
import { categories } from "../drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

const initialCategories = [
  { name: "Alfabetização", slug: "alfabetizacao", description: "Recursos para alfabetização e letramento" },
  { name: "Matemática", slug: "matematica", description: "Atividades e materiais de matemática" },
  { name: "Ciências", slug: "ciencias", description: "Recursos de ciências naturais" },
  { name: "História", slug: "historia", description: "Materiais didáticos de história" },
  { name: "Geografia", slug: "geografia", description: "Recursos de geografia" },
  { name: "Português", slug: "portugues", description: "Língua portuguesa e literatura" },
  { name: "Inglês", slug: "ingles", description: "Ensino de língua inglesa" },
  { name: "Arte", slug: "arte", description: "Atividades artísticas e culturais" },
  { name: "Educação Física", slug: "educacao-fisica", description: "Materiais para educação física" },
  { name: "Planejamento", slug: "planejamento", description: "Planos de aula e planejamento pedagógico" },
  { name: "Avaliações", slug: "avaliacoes", description: "Provas, testes e avaliações" },
  { name: "Jogos Educativos", slug: "jogos-educativos", description: "Jogos e atividades lúdicas" },
  { name: "Datas Comemorativas", slug: "datas-comemorativas", description: "Atividades para datas especiais" },
  { name: "Educação Infantil", slug: "educacao-infantil", description: "Recursos para educação infantil" },
  { name: "Ensino Fundamental I", slug: "fundamental-1", description: "Materiais para anos iniciais" },
  { name: "Ensino Fundamental II", slug: "fundamental-2", description: "Materiais para anos finais" },
  { name: "Ensino Médio", slug: "ensino-medio", description: "Recursos para ensino médio" },
];

async function seed() {
  console.log("Seeding categories...");
  
  for (const category of initialCategories) {
    await db.insert(categories).values(category).onDuplicateKeyUpdate({ set: { name: category.name } });
  }
  
  console.log(`✓ Seeded ${initialCategories.length} categories`);
  process.exit(0);
}

seed().catch((error) => {
  console.error("Error seeding categories:", error);
  process.exit(1);
});
