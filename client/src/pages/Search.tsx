import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Search as SearchIcon, Filter, X } from "lucide-react";
import { Link } from "wouter";
import {
  EDUCATION_LEVELS,
  SPECIFIC_GRADES,
  SUBJECTS,
  BNCC_COMPETENCIES,
  EXPERIENCE_FIELDS,
  RESOURCE_TYPES,
  THEMES,
  getGradesForLevel,
} from "@shared/bncc-constants";

export default function Search() {
  const [searchQuery, setSearchQuery] = useState("");
  const [educationLevel, setEducationLevel] = useState<string>("");
  const [specificGrade, setSpecificGrade] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [resourceType, setResourceType] = useState<string>("");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [selectedCompetencies, setSelectedCompetencies] = useState<string[]>([]);
  const [selectedExperienceFields, setSelectedExperienceFields] = useState<string[]>([]);
  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"recent" | "popular" | "price_asc" | "price_desc">("recent");
  const [showFilters, setShowFilters] = useState(false);

  const { data: products, isLoading } = trpc.products.search.useQuery({
    query: searchQuery || undefined,
    educationLevel: educationLevel || undefined,
    specificGrade: specificGrade || undefined,
    subject: subject || undefined,
    resourceType: resourceType || undefined,
    minPrice: minPrice ? parseFloat(minPrice) : undefined,
    maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
    bnccCompetencies: selectedCompetencies.length > 0 ? selectedCompetencies : undefined,
    experienceFields: selectedExperienceFields.length > 0 ? selectedExperienceFields : undefined,
    themes: selectedThemes.length > 0 ? selectedThemes : undefined,
    sortBy,
    limit: 50,
  });

  const availableGrades = educationLevel ? getGradesForLevel(educationLevel) : SPECIFIC_GRADES;

  const handleCompetencyToggle = (value: string) => {
    setSelectedCompetencies(prev =>
      prev.includes(value) ? prev.filter(c => c !== value) : [...prev, value]
    );
  };

  const handleExperienceFieldToggle = (value: string) => {
    setSelectedExperienceFields(prev =>
      prev.includes(value) ? prev.filter(f => f !== value) : [...prev, value]
    );
  };

  const handleThemeToggle = (value: string) => {
    setSelectedThemes(prev =>
      prev.includes(value) ? prev.filter(t => t !== value) : [...prev, value]
    );
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setEducationLevel("");
    setSpecificGrade("");
    setSubject("");
    setResourceType("");
    setMinPrice("");
    setMaxPrice("");
    setSelectedCompetencies([]);
    setSelectedExperienceFields([]);
    setSelectedThemes([]);
    setSortBy("recent");
  };

  const activeFiltersCount = [
    educationLevel,
    specificGrade,
    subject,
    resourceType,
    minPrice,
    maxPrice,
    ...selectedCompetencies,
    ...selectedExperienceFields,
    ...selectedThemes,
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <h1 className="text-2xl font-bold text-green-700 cursor-pointer">Professores Marketplace</h1>
            </Link>
            <nav className="flex gap-4">
              <Link href="/">
                <Button variant="ghost">Início</Button>
              </Link>
              <Link href="/account-setup">
                <Button variant="outline">Minha Conta</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <Card className="sticky top-24">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Filter className="w-5 h-5" />
                    Filtros
                    {activeFiltersCount > 0 && (
                      <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full">
                        {activeFiltersCount}
                      </span>
                    )}
                  </CardTitle>
                  {activeFiltersCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                      Limpar
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto">
                {/* Education Level */}
                <div>
                  <Label>Nível de Ensino</Label>
                  <Select value={educationLevel} onValueChange={setEducationLevel}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Todos</SelectItem>
                      {EDUCATION_LEVELS.map(level => (
                        <SelectItem key={level.value} value={level.value}>
                          {level.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Specific Grade */}
                {educationLevel && (
                  <div>
                    <Label>Ano/Série</Label>
                    <Select value={specificGrade} onValueChange={setSpecificGrade}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Todos</SelectItem>
                        {availableGrades.map(grade => (
                          <SelectItem key={grade.value} value={grade.value}>
                            {grade.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Subject */}
                <div>
                  <Label>Disciplina</Label>
                  <Select value={subject} onValueChange={setSubject}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Todas</SelectItem>
                      {SUBJECTS.map(subj => (
                        <SelectItem key={subj.value} value={subj.value}>
                          {subj.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Resource Type */}
                <div>
                  <Label>Tipo de Recurso</Label>
                  <Select value={resourceType} onValueChange={setResourceType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Todos</SelectItem>
                      {RESOURCE_TYPES.map(type => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Price Range */}
                <div>
                  <Label>Faixa de Preço (R$)</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      type="number"
                      placeholder="Mín"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      min="0"
                      step="0.01"
                    />
                    <Input
                      type="number"
                      placeholder="Máx"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      min="0"
                      step="0.01"
                    />
                  </div>
                </div>

                {/* Advanced Filters Accordion */}
                <Accordion type="multiple" className="w-full">
                  {/* BNCC Competencies */}
                  <AccordionItem value="competencies">
                    <AccordionTrigger>
                      Competências BNCC
                      {selectedCompetencies.length > 0 && (
                        <span className="ml-2 bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">
                          {selectedCompetencies.length}
                        </span>
                      )}
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2">
                        {BNCC_COMPETENCIES.map(comp => (
                          <div key={comp.value} className="flex items-start space-x-2">
                            <Checkbox
                              id={`comp-${comp.value}`}
                              checked={selectedCompetencies.includes(comp.value)}
                              onCheckedChange={() => handleCompetencyToggle(comp.value)}
                            />
                            <label
                              htmlFor={`comp-${comp.value}`}
                              className="text-sm cursor-pointer leading-tight"
                            >
                              {comp.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Experience Fields (Educação Infantil) */}
                  {educationLevel === "educacao_infantil" && (
                    <AccordionItem value="experience-fields">
                      <AccordionTrigger>
                        Campos de Experiência
                        {selectedExperienceFields.length > 0 && (
                          <span className="ml-2 bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">
                            {selectedExperienceFields.length}
                          </span>
                        )}
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-2">
                          {EXPERIENCE_FIELDS.map(field => (
                            <div key={field.value} className="flex items-start space-x-2">
                              <Checkbox
                                id={`field-${field.value}`}
                                checked={selectedExperienceFields.includes(field.value)}
                                onCheckedChange={() => handleExperienceFieldToggle(field.value)}
                              />
                              <label
                                htmlFor={`field-${field.value}`}
                                className="text-sm cursor-pointer leading-tight"
                              >
                                {field.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  )}

                  {/* Themes */}
                  <AccordionItem value="themes">
                    <AccordionTrigger>
                      Temas Transversais
                      {selectedThemes.length > 0 && (
                        <span className="ml-2 bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">
                          {selectedThemes.length}
                        </span>
                      )}
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2">
                        {THEMES.map(theme => (
                          <div key={theme.value} className="flex items-start space-x-2">
                            <Checkbox
                              id={`theme-${theme.value}`}
                              checked={selectedThemes.includes(theme.value)}
                              onCheckedChange={() => handleThemeToggle(theme.value)}
                            />
                            <label
                              htmlFor={`theme-${theme.value}`}
                              className="text-sm cursor-pointer leading-tight"
                            >
                              {theme.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Search Bar */}
            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      type="text"
                      placeholder="Buscar recursos educacionais..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recent">Mais Recentes</SelectItem>
                      <SelectItem value="popular">Mais Vendidos</SelectItem>
                      <SelectItem value="price_asc">Menor Preço</SelectItem>
                      <SelectItem value="price_desc">Maior Preço</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    className="lg:hidden"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    Filtros
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Results */}
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Carregando recursos...</p>
              </div>
            ) : products && products.length > 0 ? (
              <>
                <p className="text-sm text-gray-600 mb-4">
                  {products.length} {products.length === 1 ? 'recurso encontrado' : 'recursos encontrados'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <Link key={product.id} href={`/product/${product.id}`}>
                      <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                        {product.coverImageUrl && (
                          <div className="aspect-video bg-gray-100 overflow-hidden">
                            <img
                              src={product.coverImageUrl}
                              alt={product.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <CardHeader>
                          <CardTitle className="line-clamp-2">{product.title}</CardTitle>
                          <CardDescription className="line-clamp-2">
                            {product.description}
                          </CardDescription>
                        </CardHeader>
                        <CardFooter className="flex justify-between items-center">
                          <span className="text-2xl font-bold text-green-600">
                            R$ {(product.price / 100).toFixed(2)}
                          </span>
                          <span className="text-sm text-gray-500">
                            {product.salesCount} vendas
                          </span>
                        </CardFooter>
                      </Card>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-gray-500 mb-4">Nenhum recurso encontrado com os filtros selecionados.</p>
                  {activeFiltersCount > 0 && (
                    <Button onClick={clearAllFilters} variant="outline">
                      Limpar Filtros
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
