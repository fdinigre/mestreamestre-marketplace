import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, Upload, FileText, Image as ImageIcon, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";

export default function UploadProduct() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const { data: categories } = trpc.categories.list.useQuery();
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    categoryId: "",
    gradeLevel: "",
    specificGrade: "",
    subject: "",
    resourceType: "",
    pageCount: "",
    status: "draft" as "draft" | "published",
  });

  const [coverFile, setCoverFile] = useState<File | null>(null);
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

    if (!coverFile) {
      toast.error("Por favor, selecione uma imagem de capa");
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      // Upload cover image
      setUploadProgress(20);
      const coverBase64 = await fileToBase64(coverFile);
      const coverResult = await uploadFileMutation.mutateAsync({
        fileName: coverFile.name,
        fileData: coverBase64,
        contentType: coverFile.type,
        folder: 'covers',
      });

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
        categoryId: parseInt(formData.categoryId),
        gradeLevel: formData.gradeLevel,
        specificGrade: formData.specificGrade || undefined,
        subject: formData.subject,
        resourceType: formData.resourceType,
        pageCount: formData.pageCount ? parseInt(formData.pageCount) : undefined,
        coverImageUrl: coverResult.url,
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
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (50MB)
    const MAX_SIZE = 50 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      toast.error("Arquivo muito grande. Tamanho máximo: 50MB");
      return;
    }

    // Validate file type
    if (type === 'cover') {
      if (!file.type.startsWith('image/')) {
        toast.error("Por favor, selecione uma imagem válida");
        return;
      }
      setCoverFile(file);
    } else if (type === 'product' || type === 'preview') {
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

              {/* Category and Subject */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Categoria *</Label>
                  <Select
                    value={formData.categoryId}
                    onValueChange={(value) => setFormData({ ...formData, categoryId: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione a categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories?.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id.toString()}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Disciplina *</Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Ex: Português, Matemática..."
                    required
                  />
                </div>
              </div>

              {/* Grade Level and Specific Grade */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="gradeLevel">Nível de Ensino *</Label>
                  <Select
                    value={formData.gradeLevel}
                    onValueChange={(value) => setFormData({ ...formData, gradeLevel: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o nível" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="infantil">Educação Infantil</SelectItem>
                      <SelectItem value="fundamental1">Ensino Fundamental I</SelectItem>
                      <SelectItem value="fundamental2">Ensino Fundamental II</SelectItem>
                      <SelectItem value="ensino_medio">Ensino Médio</SelectItem>
                      <SelectItem value="eja">EJA</SelectItem>
                      <SelectItem value="educacao_especial">Educação Especial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="specificGrade">Ano/Série Específico</Label>
                  <Input
                    id="specificGrade"
                    value={formData.specificGrade}
                    onChange={(e) => setFormData({ ...formData, specificGrade: e.target.value })}
                    placeholder="Ex: 1ano, 2ano, 3ano..."
                  />
                </div>
              </div>

              {/* Resource Type and Page Count */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="resourceType">Tipo de Recurso *</Label>
                  <Input
                    id="resourceType"
                    value={formData.resourceType}
                    onChange={(e) => setFormData({ ...formData, resourceType: e.target.value })}
                    placeholder="Ex: Atividades, Planos de Aula, Jogos..."
                    required
                  />
                </div>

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
              </div>

              {/* Cover Image Upload */}
              <div className="space-y-2">
                <Label htmlFor="coverImage">Imagem de Capa *</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-500 transition-colors">
                  <input
                    id="coverImage"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'cover')}
                    className="hidden"
                    disabled={uploading}
                  />
                  <label htmlFor="coverImage" className="cursor-pointer">
                    {coverFile ? (
                      <div className="flex items-center justify-center gap-3">
                        <ImageIcon className="w-8 h-8 text-green-600" />
                        <div className="text-left">
                          <p className="font-medium">{coverFile.name}</p>
                          <p className="text-sm text-gray-500">{formatFileSize(coverFile.size)}</p>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.preventDefault();
                            setCoverFile(null);
                          }}
                        >
                          <X className="w-4 h-4" />
                        </Button>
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
                    accept=".pdf,.doc,.docx,.ppt,.pptx"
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
