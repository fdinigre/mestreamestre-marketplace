import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, Upload, FileText, Image as ImageIcon, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";
import { EDUCATION_LEVELS, SPECIFIC_GRADES, SUBJECTS, RESOURCE_TYPES, BNCC_COMPETENCIES, EXPERIENCE_FIELDS, THEMES } from "@shared/bncc-constants";

export default function UploadProduct() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    status: "draft" as "draft" | "published",
    pageCount: "",
    hasAnswerKey: false,
  });
  
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [selectedEducationLevels, setSelectedEducationLevels] = useState<string[]>([]);
  const [selectedGrades, setSelectedGrades] = useState<string[]>([]);
  const [selectedResourceTypes, setSelectedResourceTypes] = useState<string[]>([]);
  const [selectedCompetencies, setSelectedCompetencies] = useState<string[]>([]);
  const [selectedExperienceFields, setSelectedExperienceFields] = useState<string[]>([]);
  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");

  const [coverFiles, setCoverFiles] = useState<File[]>([]);
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [productFile, setProductFile] = useState<File | null>(null);
  const [previewFile, setPreviewFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const uploadFileMutation = trpc.upload.file.useMutation();

  const createProduct = trpc.products.create.useMutation({
    onSuccess: () => {
      toast.success("Produto criado com sucesso!");
      setLocation("/vendedor/dashboard");
    },
    onError: (error) => {
      toast.error("Erro ao criar produto: " + error.message);
      setUploading(false);
    },
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        <p className="ml-4 text-gray-600">Carregando...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    window.location.href = getLoginUrl();
    return null;
  }

  if (user?.accountType !== "seller" && user?.accountType !== "both") {
    setLocation("/");
    return null;
  }

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        resolve(base64);
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!productFile) {
      toast.error("Por favor, selecione o arquivo do produto");
      return;
    }

    if (coverFiles.length === 0) {
      toast.error("Por favor, selecione pelo menos uma imagem de capa");
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      // Upload cover images
      setUploadProgress(20);
      const coverUrls: string[] = [];
      for (let i = 0; i < coverFiles.length; i++) {
        const file = coverFiles[i];
        const coverBase64 = await fileToBase64(file);
        const coverResult = await uploadFileMutation.mutateAsync({
          fileName: file.name,
          fileData: coverBase64,
          contentType: file.type,
          folder: 'covers',
        });
        coverUrls.push(coverResult.url);
      }

      // Upload product file
      setUploadProgress(50);
      const productBase64 = await fileToBase64(productFile);
      const productResult = await uploadFileMutation.mutateAsync({
        fileName: productFile.name,
        fileData: productBase64,
        contentType: productFile.type,
        folder: 'products',
      });

      // Upload preview file if provided
      let previewResult = null;
      if (previewFile) {
        setUploadProgress(70);
        const previewBase64 = await fileToBase64(previewFile);
        previewResult = await uploadFileMutation.mutateAsync({
          fileName: previewFile.name,
          fileData: previewBase64,
          contentType: previewFile.type,
          folder: 'previews',
        });
      }

      setUploadProgress(90);

      // Create product with uploaded file URLs
      await createProduct.mutateAsync({
        title: formData.title,
        description: formData.description,
        price: Math.round(parseFloat(formData.price) * 100),
        categoryId: 1, // Default category (will be determined by subject/level)
        gradeLevel: selectedEducationLevels.join(','),
        specificGrade: selectedGrades.join(',') || undefined,
        subject: selectedSubjects.join(','),
        resourceType: selectedResourceTypes.join(','),
        pageCount: formData.pageCount ? parseInt(formData.pageCount) : undefined,
        coverImageUrl: coverUrls[mainImageIndex], // Main image for backward compatibility
        coverImages: JSON.stringify(coverUrls), // All images
        mainImageIndex,
        tags: tags.length > 0 ? JSON.stringify(tags) : undefined,
        hasAnswerKey: formData.hasAnswerKey ? 1 : 0,
        bnccCompetencies: selectedCompetencies.join(',') || undefined,
        experienceFields: selectedExperienceFields.join(',') || undefined,
        themes: selectedThemes.join(',') || undefined,
        fileUrl: productResult.url,
        fileKey: productResult.key,
        fileType: productFile.name.split('.').pop()?.toUpperCase() || 'PDF',
        fileSize: productResult.size,
        previewFileUrl: previewResult?.url,
        previewFileKey: previewResult?.key,
        previewFileSize: previewResult?.size,
        status: formData.status,
      });

      setUploadProgress(100);
    } catch (error: any) {
      console.error("Upload error:", error);
      toast.error(error.message || "Erro ao fazer upload dos arquivos");
      setUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'cover' | 'product' | 'preview') => {
    if (type === 'cover') {
      const files = Array.from(e.target.files || []);
      if (files.length === 0) return;
      
      // Validate max 5 images
      if (coverFiles.length + files.length > 5) {
        toast.error("Máximo de 5 imagens permitidas");
        return;
      }
      
      // Validate file size and type
      const MAX_SIZE = 10 * 1024 * 1024; // 10MB per image
      for (const file of files) {
        if (file.size > MAX_SIZE) {
          toast.error(`Imagem ${file.name} muito grande. Tamanho máximo: 10MB`);
          return;
        }
        if (!file.type.startsWith('image/')) {
          toast.error(`${file.name} não é uma imagem válida`);
          return;
        }
      }
      
      setCoverFiles(prev => [...prev, ...files]);
      return;
    }
    
    // Handle product and preview files
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Validate file size (50MB)
    const MAX_SIZE = 50 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      toast.error("Arquivo muito grande. Tamanho máximo: 50MB");
      return;
    }
    
    if (type === 'product' || type === 'preview') {
      const validTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      ];
      if (!validTypes.includes(file.type)) {
        toast.error("Tipo de arquivo não suportado. Use PDF, DOC, DOCX, PPT ou PPTX");
        return;
      }
      if (type === 'product') {
        setProductFile(file);
      } else {
        setPreviewFile(file);
      }
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <h1 className="text-2xl font-bold text-green-700 cursor-pointer">
                {APP_TITLE}
              </h1>
            </Link>
            <Link href="/vendedor/dashboard">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar ao Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Adicionar Novo Produto</CardTitle>
            <CardDescription>
              Preencha as informações do seu recurso educacional
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Título do Produto *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Ex: Atividades de Alfabetização - Sílabas Simples"
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Descrição *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descreva detalhadamente o conteúdo do seu material..."
                  rows={5}
                  required
                />
              </div>

              {/* Price */}
              <div className="space-y-2">
                <Label htmlFor="price">Preço (R$) *</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="15.00"
                  required
                />
              </div>

              {/* Subjects - Multi-select with checkboxes */}
              <div className="space-y-2">
                <Label>Disciplinas * (selecione uma ou mais)</Label>
                <div className="border rounded-lg p-4 grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                  {SUBJECTS.map((subject) => (
                    <div key={subject.value} className="flex items-center space-x-2">
                      <Checkbox
                        id={`subject-${subject.value}`}
                        checked={selectedSubjects.includes(subject.value)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedSubjects([...selectedSubjects, subject.value]);
                          } else {
                            setSelectedSubjects(selectedSubjects.filter(s => s !== subject.value));
                          }
                        }}
                      />
                      <label
                        htmlFor={`subject-${subject.value}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                      >
                        {subject.label}
                      </label>
                    </div>
                  ))}
                </div>
                {selectedSubjects.length > 0 && (
                  <p className="text-sm text-gray-600">
                    {selectedSubjects.length} disciplina(s) selecionada(s)
                  </p>
                )}
              </div>

              {/* Education Levels - Multi-select with checkboxes */}
              <div className="space-y-2">
                <Label>Níveis de Ensino * (selecione um ou mais)</Label>
                <div className="border rounded-lg p-4 space-y-2">
                  {EDUCATION_LEVELS.map((level) => (
                    <div key={level.value} className="flex items-center space-x-2">
                      <Checkbox
                        id={`level-${level.value}`}
                        checked={selectedEducationLevels.includes(level.value)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedEducationLevels([...selectedEducationLevels, level.value]);
                          } else {
                            setSelectedEducationLevels(selectedEducationLevels.filter(l => l !== level.value));
                            setSelectedGrades(selectedGrades.filter(g => {
                              const grade = SPECIFIC_GRADES.find(sg => sg.value === g);
                              return grade?.level !== level.value;
                            }));
                          }
                        }}
                      />
                      <label
                        htmlFor={`level-${level.value}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                      >
                        {level.label}
                      </label>
                    </div>
                  ))}
                </div>
                {selectedEducationLevels.length > 0 && (
                  <p className="text-sm text-gray-600">
                    {selectedEducationLevels.length} nível(is) selecionado(s)
                  </p>
                )}
              </div>

              {/* Specific Grades - Multi-select with checkboxes (filtered by selected levels) */}
              {selectedEducationLevels.length > 0 && (
                <div className="space-y-2">
                  <Label>Anos/Séries Específicos (opcional)</Label>
                  <div className="border rounded-lg p-4 space-y-3 max-h-64 overflow-y-auto">
                    {selectedEducationLevels.map(levelValue => {
                      const levelGrades = SPECIFIC_GRADES.filter(g => g.level === levelValue || g.level === 'all');
                      const levelLabel = EDUCATION_LEVELS.find(l => l.value === levelValue)?.label;
                      
                      return (
                        <div key={levelValue} className="space-y-2">
                          <p className="text-sm font-semibold text-gray-700">{levelLabel}</p>
                          <div className="grid grid-cols-2 gap-2 pl-4">
                            {levelGrades.map((grade) => (
                              <div key={grade.value} className="flex items-center space-x-2">
                                <Checkbox
                                  id={`grade-${grade.value}`}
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
                                  htmlFor={`grade-${grade.value}`}
                                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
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
                    <p className="text-sm text-gray-600">
                      {selectedGrades.length} ano(s)/série(s) selecionado(s)
                    </p>
                  )}
                </div>
              )}

              {/* Resource Types - Multi-select Checkboxes */}
              <div className="space-y-2">
                <Label>Tipos de Recurso * (selecione um ou mais)</Label>
                <div className="border rounded-lg p-4 grid grid-cols-2 gap-3 max-h-64 overflow-y-auto">
                  {RESOURCE_TYPES.map((type) => (
                    <div key={type.value} className="flex items-center space-x-2">
                      <Checkbox
                        id={`resource-type-${type.value}`}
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
                        htmlFor={`resource-type-${type.value}`}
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

              {/* BNCC Competencies */}
              <div className="space-y-2">
                <Label>Competências BNCC</Label>
                <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto border rounded-md p-3">
                  {BNCC_COMPETENCIES.map((comp) => (
                    <div key={comp.value} className="flex items-start space-x-2">
                      <Checkbox
                        id={`competency-${comp.value}`}
                        checked={selectedCompetencies.includes(comp.value)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedCompetencies([...selectedCompetencies, comp.value]);
                          } else {
                            setSelectedCompetencies(selectedCompetencies.filter(c => c !== comp.value));
                          }
                        }}
                      />
                      <label
                        htmlFor={`competency-${comp.value}`}
                        className="text-sm cursor-pointer flex-1"
                      >
                        <span className="font-medium">{comp.label}</span>
                        <span className="text-gray-600 block text-xs">{comp.description}</span>
                      </label>
                    </div>
                  ))}
                </div>
                {selectedCompetencies.length > 0 && (
                  <p className="text-xs text-gray-600 mt-1">
                    {selectedCompetencies.length} selecionada(s)
                  </p>
                )}
              </div>

              {/* Experience Fields (Educação Infantil) */}
              <div className="space-y-2">
                <Label>Campos de Experiência (Educação Infantil)</Label>
                <div className="grid grid-cols-1 gap-2 border rounded-md p-3">
                  {EXPERIENCE_FIELDS.map((field) => (
                    <div key={field.value} className="flex items-center space-x-2">
                      <Checkbox
                        id={`field-${field.value}`}
                        checked={selectedExperienceFields.includes(field.value)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedExperienceFields([...selectedExperienceFields, field.value]);
                          } else {
                            setSelectedExperienceFields(selectedExperienceFields.filter(f => f !== field.value));
                          }
                        }}
                      />
                      <label
                        htmlFor={`field-${field.value}`}
                        className="text-sm cursor-pointer"
                      >
                        {field.label}
                      </label>
                    </div>
                  ))}
                </div>
                {selectedExperienceFields.length > 0 && (
                  <p className="text-xs text-gray-600 mt-1">
                    {selectedExperienceFields.length} selecionado(s)
                  </p>
                )}
              </div>

              {/* Themes */}
              <div className="space-y-2">
                <Label>Temas Transversais</Label>
                <div className="grid grid-cols-2 gap-2 border rounded-md p-3">
                  {THEMES.map((theme) => (
                    <div key={theme.value} className="flex items-center space-x-2">
                      <Checkbox
                        id={`theme-${theme.value}`}
                        checked={selectedThemes.includes(theme.value)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedThemes([...selectedThemes, theme.value]);
                          } else {
                            setSelectedThemes(selectedThemes.filter(t => t !== theme.value));
                          }
                        }}
                      />
                      <label
                        htmlFor={`theme-${theme.value}`}
                        className="text-sm cursor-pointer"
                      >
                        {theme.label}
                      </label>
                    </div>
                  ))}
                </div>
                {selectedThemes.length > 0 && (
                  <p className="text-xs text-gray-600 mt-1">
                    {selectedThemes.length} selecionado(s)
                  </p>
                )}
              </div>

              {/* Page Count */}
              <div className="space-y-2">
                <Label htmlFor="pageCount">Número de Páginas</Label>
                <Input
                  id="pageCount"
                  type="number"
                  min="1"
                  value={formData.pageCount}
                  onChange={(e) => setFormData({ ...formData, pageCount: e.target.value })}
                  placeholder="Ex: 10"
                />
              </div>

              {/* Cover Images Upload (Multiple) */}
              <div className="space-y-2">
                <Label htmlFor="coverImage">Imagens do Produto * (até 5)</Label>
                
                {/* Image Gallery */}
                {coverFiles.length > 0 && (
                  <div className="grid grid-cols-5 gap-2 mb-4">
                    {coverFiles.map((file, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`Preview ${index + 1}`}
                          className={`w-full h-24 object-cover rounded border-2 ${
                            index === mainImageIndex ? 'border-blue-500' : 'border-gray-300'
                          }`}
                        />
                        {index === mainImageIndex && (
                          <div className="absolute top-1 left-1 bg-blue-500 text-white text-xs px-2 py-0.5 rounded">
                            Principal
                          </div>
                        )}
                        <div className="absolute top-1 right-1 flex gap-1">
                          {index !== mainImageIndex && (
                            <Button
                              type="button"
                              size="sm"
                              variant="secondary"
                              className="h-6 w-6 p-0"
                              onClick={() => setMainImageIndex(index)}
                              title="Definir como principal"
                            >
                              <ImageIcon className="w-3 h-3" />
                            </Button>
                          )}
                          <Button
                            type="button"
                            size="sm"
                            variant="destructive"
                            className="h-6 w-6 p-0"
                            onClick={() => {
                              const newFiles = coverFiles.filter((_, i) => i !== index);
                              setCoverFiles(newFiles);
                              if (mainImageIndex === index) setMainImageIndex(0);
                              else if (mainImageIndex > index) setMainImageIndex(mainImageIndex - 1);
                            }}
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-500 transition-colors">
                  <input
                    id="coverImage"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => handleFileChange(e, 'cover')}
                    className="hidden"
                    disabled={uploading || coverFiles.length >= 5}
                  />
                  <label htmlFor="coverImage" className="cursor-pointer">
                    {coverFiles.length >= 5 ? (
                      <div>
                        <ImageIcon className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600">Máximo de 5 imagens atingido</p>
                      </div>
                    ) : (
                      <div>
                        <Upload className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600">
                          Clique para selecionar uma imagem
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          JPG, PNG ou GIF (máx. 50MB)
                        </p>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {/* Product File Upload */}
              <div className="space-y-2">
                <Label htmlFor="productFile">Arquivo do Produto *</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-500 transition-colors">
                  <input
                    id="productFile"
                    type="file"
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.zip,.rar,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileChange(e, 'product')}
                    className="hidden"
                    disabled={uploading}
                  />
                  <label htmlFor="productFile" className="cursor-pointer">
                    {productFile ? (
                      <div className="flex items-center justify-center gap-3">
                        <FileText className="w-8 h-8 text-blue-600" />
                        <div className="text-left">
                          <p className="font-medium">{productFile.name}</p>
                          <p className="text-sm text-gray-500">{formatFileSize(productFile.size)}</p>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.preventDefault();
                            setProductFile(null);
                          }}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <div>
                        <Upload className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600">
                          Clique para selecionar o arquivo
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          PDF, DOC, DOCX, PPT ou PPTX (máx. 50MB)
                        </p>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {/* Preview File Upload (Optional) */}
              <div className="space-y-2">
                <Label htmlFor="previewFile">
                  Arquivo de Preview Gratuito (Opcional)
                </Label>
                <p className="text-sm text-gray-600 mb-2">
                  Faça upload de um PDF com preview do produto que compradores podem baixar gratuitamente
                </p>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
                  <input
                    id="previewFile"
                    type="file"
                    accept=".pdf"
                    onChange={(e) => handleFileChange(e, 'preview')}
                    className="hidden"
                    disabled={uploading}
                  />
                  <label htmlFor="previewFile" className="cursor-pointer">
                    {previewFile ? (
                      <div className="flex items-center justify-center gap-3">
                        <FileText className="w-8 h-8 text-purple-600" />
                        <div className="text-left">
                          <p className="font-medium">{previewFile.name}</p>
                          <p className="text-sm text-gray-500">{formatFileSize(previewFile.size)}</p>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.preventDefault();
                            setPreviewFile(null);
                          }}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <div>
                        <Upload className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600">
                          Clique para selecionar o preview (PDF)
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Apenas PDF (máx. 50MB)
                        </p>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <Label htmlFor="tags">Tags (Opcional)</Label>
                <p className="text-sm text-gray-600 mb-2">
                  Adicione palavras-chave para ajudar na busca (ex: alfabetização, jogos, atividades)
                </p>
                <div className="flex gap-2">
                  <Input
                    id="tags"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        if (tagInput.trim() && tags.length < 10) {
                          setTags([...tags, tagInput.trim()]);
                          setTagInput('');
                        } else if (tags.length >= 10) {
                          toast.error('Máximo de 10 tags permitidas');
                        }
                      }
                    }}
                    placeholder="Digite uma tag e pressione Enter"
                    disabled={uploading || tags.length >= 10}
                  />
                  <Button
                    type="button"
                    onClick={() => {
                      if (tagInput.trim() && tags.length < 10) {
                        setTags([...tags, tagInput.trim()]);
                        setTagInput('');
                      } else if (tags.length >= 10) {
                        toast.error('Máximo de 10 tags permitidas');
                      }
                    }}
                    disabled={!tagInput.trim() || uploading || tags.length >= 10}
                  >
                    Adicionar
                  </Button>
                </div>
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {tags.map((tag, index) => (
                      <div
                        key={index}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => setTags(tags.filter((_, i) => i !== index))}
                          className="hover:text-blue-900"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Answer Key Checkbox */}
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="hasAnswerKey"
                  checked={formData.hasAnswerKey}
                  onChange={(e) => setFormData({ ...formData, hasAnswerKey: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  disabled={uploading}
                />
                <Label htmlFor="hasAnswerKey" className="cursor-pointer">
                  Este recurso inclui gabarito/respostas
                </Label>
              </div>

              {/* Upload Progress */}
              {uploading && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Fazendo upload...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <Progress value={uploadProgress} className="w-full" />
                </div>
              )}

              {/* Status */}
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value: "draft" | "published") => setFormData({ ...formData, status: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Rascunho</SelectItem>
                    <SelectItem value="published">Publicado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  disabled={uploading}
                  className="flex-1"
                >
                  {uploading ? "Fazendo upload..." : "Criar Produto"}
                </Button>
                <Link href="/vendedor/dashboard">
                  <Button type="button" variant="outline" disabled={uploading}>
                    Cancelar
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
