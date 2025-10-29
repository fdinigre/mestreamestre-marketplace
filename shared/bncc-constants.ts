// BNCC Categories and Educational Classification Constants

export const EDUCATION_LEVELS = [
  { value: "educacao_infantil", label: "Educação Infantil" },
  { value: "fundamental_anos_iniciais", label: "Ensino Fundamental - Anos Iniciais" },
  { value: "fundamental_anos_finais", label: "Ensino Fundamental - Anos Finais" },
  { value: "ensino_medio", label: "Ensino Médio" },
  { value: "eja", label: "EJA - Educação de Jovens e Adultos" },
  { value: "educacao_especial", label: "Educação Especial" },
] as const;

export const SPECIFIC_GRADES = [
  // Educação Infantil
  { value: "creche", label: "Creche (0-3 anos)", level: "educacao_infantil" },
  { value: "pre_1", label: "Pré I (4 anos)", level: "educacao_infantil" },
  { value: "pre_2", label: "Pré II (5 anos)", level: "educacao_infantil" },
  
  // Fundamental Anos Iniciais
  { value: "1_ano", label: "1º ano", level: "fundamental_anos_iniciais" },
  { value: "2_ano", label: "2º ano", level: "fundamental_anos_iniciais" },
  { value: "3_ano", label: "3º ano", level: "fundamental_anos_iniciais" },
  { value: "4_ano", label: "4º ano", level: "fundamental_anos_iniciais" },
  { value: "5_ano", label: "5º ano", level: "fundamental_anos_iniciais" },
  
  // Fundamental Anos Finais
  { value: "6_ano", label: "6º ano", level: "fundamental_anos_finais" },
  { value: "7_ano", label: "7º ano", level: "fundamental_anos_finais" },
  { value: "8_ano", label: "8º ano", level: "fundamental_anos_finais" },
  { value: "9_ano", label: "9º ano", level: "fundamental_anos_finais" },
  
  // Ensino Médio
  { value: "1_serie_em", label: "1ª série", level: "ensino_medio" },
  { value: "2_serie_em", label: "2ª série", level: "ensino_medio" },
  { value: "3_serie_em", label: "3ª série", level: "ensino_medio" },
  
  // Multisseriado
  { value: "multisseriado", label: "Multisseriado", level: "all" },
] as const;

export const SUBJECTS = [
  { value: "lingua_portuguesa", label: "Língua Portuguesa" },
  { value: "matematica", label: "Matemática" },
  { value: "ciencias", label: "Ciências" },
  { value: "historia", label: "História" },
  { value: "geografia", label: "Geografia" },
  { value: "arte", label: "Arte" },
  { value: "educacao_fisica", label: "Educação Física" },
  { value: "lingua_inglesa", label: "Língua Inglesa" },
  { value: "ensino_religioso", label: "Ensino Religioso" },
  { value: "interdisciplinar", label: "Interdisciplinar" },
] as const;

export const BNCC_COMPETENCIES = [
  { value: "conhecimento", label: "1. Conhecimento", description: "Valorizar conhecimentos sobre o mundo" },
  { value: "pensamento_cientifico", label: "2. Pensamento Científico, Crítico e Criativo", description: "Investigar e resolver problemas" },
  { value: "repertorio_cultural", label: "3. Repertório Cultural", description: "Valorizar manifestações artísticas e culturais" },
  { value: "comunicacao", label: "4. Comunicação", description: "Utilizar diferentes linguagens" },
  { value: "cultura_digital", label: "5. Cultura Digital", description: "Usar tecnologias de forma crítica" },
  { value: "trabalho_projeto_vida", label: "6. Trabalho e Projeto de Vida", description: "Fazer escolhas alinhadas à cidadania" },
  { value: "argumentacao", label: "7. Argumentação", description: "Argumentar com base em fatos" },
  { value: "autoconhecimento", label: "8. Autoconhecimento e Autocuidado", description: "Cuidar da saúde física e emocional" },
  { value: "empatia_cooperacao", label: "9. Empatia e Cooperação", description: "Exercitar empatia e diálogo" },
  { value: "responsabilidade_cidadania", label: "10. Responsabilidade e Cidadania", description: "Agir com autonomia e responsabilidade" },
] as const;

export const EXPERIENCE_FIELDS = [
  { value: "o_eu_o_outro_nos", label: "O eu, o outro e o nós" },
  { value: "corpo_gestos_movimentos", label: "Corpo, gestos e movimentos" },
  { value: "tracos_sons_cores_formas", label: "Traços, sons, cores e formas" },
  { value: "escuta_fala_pensamento_imaginacao", label: "Escuta, fala, pensamento e imaginação" },
  { value: "espacos_tempos_quantidades", label: "Espaços, tempos, quantidades, relações e transformações" },
] as const;

export const RESOURCE_TYPES = [
  { value: "atividades_impressas", label: "Atividades Impressas" },
  { value: "planos_aula", label: "Planos de Aula" },
  { value: "jogos_educativos", label: "Jogos Educativos" },
  { value: "projetos_pedagogicos", label: "Projetos Pedagógicos" },
  { value: "avaliacoes_provas", label: "Avaliações e Provas" },
  { value: "sequencias_didaticas", label: "Sequências Didáticas" },
  { value: "material_apoio", label: "Material de Apoio" },
  { value: "decoracao_sala", label: "Decoração de Sala" },
  { value: "murais_cartazes", label: "Murais e Cartazes" },
  { value: "fichas_leitura", label: "Fichas de Leitura" },
] as const;

export const THEMES = [
  { value: "alfabetizacao_letramento", label: "Alfabetização e Letramento" },
  { value: "educacao_ambiental", label: "Educação Ambiental" },
  { value: "educacao_financeira", label: "Educação Financeira" },
  { value: "educacao_transito", label: "Educação para o Trânsito" },
  { value: "direitos_humanos", label: "Direitos Humanos" },
  { value: "diversidade_inclusao", label: "Diversidade e Inclusão" },
  { value: "tecnologia_inovacao", label: "Tecnologia e Inovação" },
  { value: "saude_bem_estar", label: "Saúde e Bem-estar" },
  { value: "cidadania_etica", label: "Cidadania e Ética" },
  { value: "datas_comemorativas", label: "Datas Comemorativas" },
] as const;

// Helper functions
export function getEducationLevelLabel(value: string): string {
  return EDUCATION_LEVELS.find(level => level.value === value)?.label || value;
}

export function getSubjectLabel(value: string): string {
  return SUBJECTS.find(subject => subject.value === value)?.label || value;
}

export function getSpecificGradeLabel(value: string): string {
  return SPECIFIC_GRADES.find(grade => grade.value === value)?.label || value;
}

export function getResourceTypeLabel(value: string): string {
  return RESOURCE_TYPES.find(type => type.value === value)?.label || value;
}

export function getGradesForLevel(level: string) {
  return SPECIFIC_GRADES.filter(grade => grade.level === level || grade.level === "all");
}
