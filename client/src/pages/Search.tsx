import { useState } from "react";
import { trpc } from "@/lib/trpc";
import SiteHeader from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Search as SearchIcon, Filter, X, Clock, Star, Bookmark, Save } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";
import { Link, useLocation, useSearch } from "wouter";
import { useEffect } from "react";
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
  const [selectedEducationLevels, setSelectedEducationLevels] = useState<string[]>([]);
  const [selectedGrades, setSelectedGrades] = useState<string[]>([]);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [selectedResourceTypes, setSelectedResourceTypes] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [selectedCompetencies, setSelectedCompetencies] = useState<string[]>([]);
  const [selectedExperienceFields, setSelectedExperienceFields] = useState<string[]>([]);
  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"recent" | "popular" | "price_asc" | "price_desc">("recent");
  const [minRating, setMinRating] = useState<string>("");
  const [onlyFree, setOnlyFree] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const searchParams = new URLSearchParams(useSearch());
  
  // Handle URL query parameter
  useEffect(() => {
    const queryParam = searchParams.get('q');
    if (queryParam) {
      setSearchQuery(queryParam);
    }
  }, []);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [savingSearch, setSavingSearch] = useState(false);
  const { isAuthenticated } = useAuth();
  
  const { data: suggestions } = trpc.search.suggestions.useQuery(
    { query: searchQuery },
    { enabled: isAuthenticated && searchQuery.length > 0 }
  );
  
  const { data: savedSearches } = trpc.search.getSavedSearches.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );
  
  const { data: searchHistory } = trpc.search.getHistory.useQuery(
    { limit: 5 },
    { enabled: isAuthenticated }
  );
  
  const utils = trpc.useUtils();
  
  const saveSearchMutation = trpc.search.saveSearch.useMutation({
    onSuccess: () => {
      toast.success("Busca salva com sucesso!");
      utils.search.getSavedSearches.invalidate();
      setSavingSearch(false);
    },
    onError: (error) => {
      toast.error(error.message);
      setSavingSearch(false);
    },
  });
  
  const deleteSavedSearchMutation = trpc.search.deleteSavedSearch.useMutation({
    onSuccess: () => {
      toast.success("Busca removida");
      utils.search.getSavedSearches.invalidate();
    },
  });

  const { data: products, isLoading } = trpc.products.search.useQuery({
    query: searchQuery || undefined,
    educationLevel: selectedEducationLevels.length > 0 ? selectedEducationLevels[0] : undefined,
    specificGrade: selectedGrades.length > 0 ? selectedGrades[0] : undefined,
    subject: selectedSubjects.length > 0 ? selectedSubjects[0] : undefined,
    resourceType: selectedResourceTypes.length > 0 ? selectedResourceTypes[0] : undefined,
    minPrice: minPrice ? parseFloat(minPrice) : undefined,
    maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
    bnccCompetencies: selectedCompetencies.length > 0 ? selectedCompetencies : undefined,
    experienceFields: selectedExperienceFields.length > 0 ? selectedExperienceFields : undefined,
    themes: selectedThemes.length > 0 ? selectedThemes : undefined,
    sortBy,
    onlyFree: onlyFree || undefined,
    limit: 50,
  });

  const availableGrades = selectedEducationLevels.length > 0 ? getGradesForLevel(selectedEducationLevels[0]) : SPECIFIC_GRADES;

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
    setSelectedEducationLevels([]);
    setSelectedGrades([]);
    setSelectedSubjects([]);
    setSelectedResourceTypes([]);
    setMinPrice("");
    setMaxPrice("");
    setMinRating("");
    setOnlyFree(false);
    setSelectedCompetencies([]);
    setSelectedExperienceFields([]);
    setSelectedThemes([]);
    setSortBy("recent");
  };

  const activeFiltersCount = [
    ...selectedEducationLevels,
    ...selectedGrades,
    ...selectedSubjects,
    ...selectedResourceTypes,
    minPrice,
    maxPrice,
    minRating,
    onlyFree,
    ...selectedCompetencies,
    ...selectedExperienceFields,
    ...selectedThemes,
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <SiteHeader />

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
                {/* Education Levels - Multi-select */}
                <div>
                  <Label>Níveis de Ensino</Label>
                  <div className="border rounded-lg p-3 space-y-2 max-h-64 overflow-y-auto">
                    {EDUCATION_LEVELS.map(level => (
                      <div key={level.value} className="flex items-center space-x-2">
                        <Checkbox
                          id={`filter-level-${level.value}`}
                          checked={selectedEducationLevels.includes(level.value)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedEducationLevels([...selectedEducationLevels, level.value]);
                            } else {
                              setSelectedEducationLevels(selectedEducationLevels.filter(l => l !== level.value));
                              // Remove grades from removed level
                              setSelectedGrades(selectedGrades.filter(g => {
                                const grade = SPECIFIC_GRADES.find(sg => sg.value === g);
                                return grade?.level !== level.value;
                              }));
                            }
                          }}
                        />
                        <label
                          htmlFor={`filter-level-${level.value}`}
                          className="text-sm cursor-pointer"
                        >
                          {level.label}
                        </label>
                      </div>
                    ))}
                  </div>
                  {selectedEducationLevels.length > 0 && (
                    <p className="text-xs text-gray-600 mt-1">
                      {selectedEducationLevels.length} selecionado(s)
                    </p>
                  )}
                </div>

                {/* Specific Grades - Multi-select */}
                {selectedEducationLevels.length > 0 && (
                  <div>
                    <Label>Anos/Séries</Label>
                    <div className="border rounded-lg p-3 space-y-3 max-h-64 overflow-y-auto">
                      {selectedEducationLevels.map(levelValue => {
                        const levelGrades = SPECIFIC_GRADES.filter(g => g.level === levelValue || g.level === 'all');
                        const levelLabel = EDUCATION_LEVELS.find(l => l.value === levelValue)?.label;
                        
                        return (
                          <div key={levelValue} className="space-y-2">
                            <p className="text-xs font-semibold text-gray-700">{levelLabel}</p>
                            <div className="space-y-1 pl-3">
                              {levelGrades.map((grade) => (
                                <div key={grade.value} className="flex items-center space-x-2">
                                  <Checkbox
                                    id={`filter-grade-${grade.value}`}
                                    checked={selectedGrades.includes(grade.value)}
                                    onCheckedChange={(checked) => {
                                      if (checked) {
                                        setSelectedGrades([...selectedGrades, grade.value]);
                                      } else {
                                        setSelectedGrades(selectedGrades.filter(g => g !== grade.value));
                                      }
                                    }}
                                  />
                                  <label
                                    htmlFor={`filter-grade-${grade.value}`}
                                    className="text-sm cursor-pointer"
                                  >
                                    {grade.label}
                                  </label>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    {selectedGrades.length > 0 && (
                      <p className="text-xs text-gray-600 mt-1">
                        {selectedGrades.length} selecionado(s)
                      </p>
                    )}
                  </div>
                )}

                {/* Subjects - Multi-select */}
                <div>
                  <Label>Disciplinas</Label>
                  <div className="border rounded-lg p-3 grid grid-cols-1 gap-2 max-h-64 overflow-y-auto">
                    {SUBJECTS.map(subj => (
                      <div key={subj.value} className="flex items-center space-x-2">
                        <Checkbox
                          id={`filter-subject-${subj.value}`}
                          checked={selectedSubjects.includes(subj.value)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedSubjects([...selectedSubjects, subj.value]);
                            } else {
                              setSelectedSubjects(selectedSubjects.filter(s => s !== subj.value));
                            }
                          }}
                        />
                        <label
                          htmlFor={`filter-subject-${subj.value}`}
                          className="text-sm cursor-pointer"
                        >
                          {subj.label}
                        </label>
                      </div>
                    ))}
                  </div>
                  {selectedSubjects.length > 0 && (
                    <p className="text-xs text-gray-600 mt-1">
                      {selectedSubjects.length} selecionada(s)
                    </p>
                  )}
                </div>

                {/* Resource Types - Multi-select */}
                <div>
                  <Label>Tipos de Recurso</Label>
                  <div className="border rounded-lg p-3 grid grid-cols-1 gap-2 max-h-64 overflow-y-auto">
                    {RESOURCE_TYPES.map(type => (
                      <div key={type.value} className="flex items-center space-x-2">
                        <Checkbox
                          id={`filter-resource-${type.value}`}
                          checked={selectedResourceTypes.includes(type.value)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedResourceTypes([...selectedResourceTypes, type.value]);
                            } else {
                              setSelectedResourceTypes(selectedResourceTypes.filter(t => t !== type.value));
                            }
                          }}
                        />
                        <label
                          htmlFor={`filter-resource-${type.value}`}
                          className="text-sm cursor-pointer"
                        >
                          {type.label}
                        </label>
                      </div>
                    ))}
                  </div>
                  {selectedResourceTypes.length > 0 && (
                    <p className="text-xs text-gray-600 mt-1">
                      {selectedResourceTypes.length} selecionado(s)
                    </p>
                  )}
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

                {/* Minimum Rating Filter */}
                <div>
                  <Label>Avaliação Mínima</Label>
                  <Select value={minRating} onValueChange={setMinRating}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Todas as avaliações" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas as avaliações</SelectItem>
                      <SelectItem value="4">⭐ 4+ estrelas</SelectItem>
                      <SelectItem value="3">⭐ 3+ estrelas</SelectItem>
                      <SelectItem value="2">⭐ 2+ estrelas</SelectItem>
                      <SelectItem value="1">⭐ 1+ estrela</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Only Free Products Filter */}
                <div className="flex items-center space-x-2 py-2">
                  <Checkbox 
                    id="onlyFree" 
                    checked={onlyFree}
                    onCheckedChange={(checked) => setOnlyFree(checked as boolean)}
                  />
                  <Label 
                    htmlFor="onlyFree" 
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    Apenas Produtos Gratuitos
                  </Label>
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
                  {selectedEducationLevels.includes("educacao_infantil") && (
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
            {/* Saved Searches */}
            {isAuthenticated && savedSearches && savedSearches.length > 0 && (
              <Card className="mb-4">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Bookmark className="w-4 h-4" />
                    Buscas Salvas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {savedSearches.map((saved) => (
                      <div key={saved.id} className="flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                        <button
                          onClick={() => {
                            const filters = JSON.parse(saved.filters);
                            setSearchQuery(filters.query || '');
                            setSelectedEducationLevels(filters.selectedEducationLevels || []);
                            setSelectedGrades(filters.selectedGrades || []);
                            setSelectedSubjects(filters.selectedSubjects || []);
                            setSelectedResourceTypes(filters.resourceType ? [filters.resourceType] : []);
                            setMinPrice(filters.minPrice?.toString() || '');
                            setMaxPrice(filters.maxPrice?.toString() || '');
                            setSelectedCompetencies(filters.bnccCompetencies || []);
                            setSelectedExperienceFields(filters.experienceFields || []);
                            setSelectedThemes(filters.themes || []);
                            toast.success(`Busca "${saved.name}" carregada`);
                          }}
                          className="hover:underline"
                        >
                          {saved.name}
                        </button>
                        <button
                          onClick={() => deleteSavedSearchMutation.mutate({ id: saved.id })}
                          className="hover:bg-blue-100 rounded-full p-0.5"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Search Bar */}
            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="flex gap-2 mb-2">
                  <div className="relative flex-1">
                    <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      type="text"
                      placeholder="Buscar recursos educacionais..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onFocus={() => setShowSuggestions(true)}
                      onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                      className="pl-10"
                    />
                    
                    {/* Autocomplete Suggestions */}
                    {isAuthenticated && showSuggestions && searchQuery.length > 0 && suggestions && suggestions.length > 0 && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-white border rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto">
                        {suggestions.map((suggestion, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              setSearchQuery(suggestion.text);
                              setShowSuggestions(false);
                            }}
                            className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 border-b last:border-b-0"
                          >
                            {suggestion.type === 'history' ? (
                              <Clock className="w-4 h-4 text-gray-400" />
                            ) : (
                              <Star className="w-4 h-4 text-yellow-500" />
                            )}
                            <span className="flex-1">{suggestion.text}</span>
                            {suggestion.type === 'history' && suggestion.count !== undefined && (
                              <span className="text-xs text-gray-500">{suggestion.count} resultados</span>
                            )}
                          </button>
                        ))}
                      </div>
                    )}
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
                  {isAuthenticated && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        const name = prompt("Nome para esta busca:");
                        if (name) {
                          const filters = {
                            query: searchQuery,
                            selectedEducationLevels,
                            selectedGrades,
                            selectedSubjects,
                            resourceType: selectedResourceTypes.length > 0 ? selectedResourceTypes[0] : undefined,
                            minPrice: minPrice ? parseFloat(minPrice) : undefined,
                            maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
                            bnccCompetencies: selectedCompetencies,
                            experienceFields: selectedExperienceFields,
                            themes: selectedThemes,
                            sortBy,
                          };
                          saveSearchMutation.mutate({
                            name,
                            query: searchQuery,
                            filters: JSON.stringify(filters),
                          });
                        }
                      }}
                      disabled={saveSearchMutation.isPending}
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Salvar Busca
                    </Button>
                  )}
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
