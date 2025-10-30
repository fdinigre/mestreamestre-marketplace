import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, Package } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";

export default function CreateBundle() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const { data: myProducts } = trpc.products.myProducts.useQuery();
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    discountPercentage: "10",
    status: "draft" as "draft" | "published",
  });

  const [selectedProducts, setSelectedProducts] = useState<number[]>([]);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const uploadFileMutation = trpc.upload.file.useMutation();
  const createBundle = trpc.bundles.create.useMutation({
    onSuccess: () => {
      toast.success("Bundle criado com sucesso!");
      setLocation("/vendedor/dashboard");
    },
    onError: (error) => {
      toast.error("Erro ao criar bundle: " + error.message);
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
      reader.onerror = (error: any) => reject(error);
    });
  };

  const handleProductToggle = (productId: number) => {
    setSelectedProducts(prev => 
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const selectedProductsList = myProducts?.filter(p => selectedProducts.includes(p.id)) || [];
  const totalPrice = selectedProductsList.reduce((sum, p) => sum + p.price, 0);
  const discountAmount = Math.round(totalPrice * (parseFloat(formData.discountPercentage) / 100));
  const finalPrice = totalPrice - discountAmount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedProducts.length < 2) {
      toast.error("Selecione pelo menos 2 produtos para criar um bundle");
      return;
    }

    setUploading(true);

    try {
      let coverImageUrl = "";

      // Upload cover image if provided
      if (coverFile) {
        const coverBase64 = await fileToBase64(coverFile);
        const coverResult = await uploadFileMutation.mutateAsync({
          fileName: coverFile.name,
          fileData: coverBase64,
          contentType: coverFile.type,
          folder: 'bundle-covers',
        });
        coverImageUrl = coverResult.url;
      }

      // Create bundle
      await createBundle.mutateAsync({
        title: formData.title,
        description: formData.description,
        discountPercentage: parseInt(formData.discountPercentage),
        coverImageUrl: coverImageUrl || undefined,
        productIds: selectedProducts,
        status: formData.status,
      });
    } catch (error: any) {
      console.error("Bundle creation error:", error);
      toast.error(error.message || "Erro ao criar bundle");
      setUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error("Por favor, selecione uma imagem válida");
      return;
    }

    setCoverFile(file);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <h1 className="text-2xl font-bold text-purple-700 cursor-pointer">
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

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Package className="w-6 h-6" />
              Criar Bundle de Produtos
            </CardTitle>
            <CardDescription>
              Agrupe seus produtos e ofereça um desconto especial
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Título do Bundle *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Ex: Kit Completo de Alfabetização"
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descreva o que está incluído neste bundle..."
                  rows={4}
                />
              </div>

              {/* Discount Percentage */}
              <div className="space-y-2">
                <Label htmlFor="discount">Desconto (%) *</Label>
                <Input
                  id="discount"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.discountPercentage}
                  onChange={(e) => setFormData({ ...formData, discountPercentage: e.target.value })}
                  required
                />
                <p className="text-sm text-gray-600">
                  Desconto aplicado sobre o preço total dos produtos selecionados
                </p>
              </div>

              {/* Cover Image */}
              <div className="space-y-2">
                <Label htmlFor="coverImage">Imagem de Capa (Opcional)</Label>
                <Input
                  id="coverImage"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  disabled={uploading}
                />
                {coverFile && (
                  <p className="text-sm text-gray-600">
                    Selecionado: {coverFile.name}
                  </p>
                )}
              </div>

              {/* Product Selection */}
              <div className="space-y-3">
                <Label>Selecione os Produtos * (mínimo 2)</Label>
                <div className="border rounded-lg p-4 max-h-96 overflow-y-auto space-y-3">
                  {myProducts && myProducts.length > 0 ? (
                    myProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50"
                      >
                        <Checkbox
                          id={`product-${product.id}`}
                          checked={selectedProducts.includes(product.id)}
                          onCheckedChange={() => handleProductToggle(product.id)}
                        />
                        <label
                          htmlFor={`product-${product.id}`}
                          className="flex-1 cursor-pointer flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            {product.coverImageUrl && (
                              <img
                                src={product.coverImageUrl}
                                alt={product.title}
                                className="w-12 h-12 object-cover rounded"
                              />
                            )}
                            <div>
                              <p className="font-medium">{product.title}</p>
                              <p className="text-sm text-gray-600">{product.subject}</p>
                            </div>
                          </div>
                          <span className="font-semibold text-green-600">
                            R$ {(product.price / 100).toFixed(2)}
                          </span>
                        </label>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-600 text-center py-4">
                      Você ainda não tem produtos. Crie produtos primeiro para poder criar bundles.
                    </p>
                  )}
                </div>
              </div>

              {/* Price Summary */}
              {selectedProducts.length >= 2 && (
                <Card className="bg-gradient-to-br from-green-50 to-blue-50">
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-3">Resumo de Preços</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Preço Total dos Produtos:</span>
                        <span className="font-medium">R$ {(totalPrice / 100).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-red-600">
                        <span>Desconto ({formData.discountPercentage}%):</span>
                        <span className="font-medium">- R$ {(discountAmount / 100).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-lg font-bold text-green-700 pt-2 border-t">
                        <span>Preço do Bundle:</span>
                        <span>R$ {(finalPrice / 100).toFixed(2)}</span>
                      </div>
                      <p className="text-xs text-gray-600 pt-2">
                        Economia de R$ {(discountAmount / 100).toFixed(2)} para o comprador!
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Status */}
              <div className="space-y-2">
                <Label>Status</Label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value="draft"
                      checked={formData.status === "draft"}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as "draft" })}
                    />
                    <span>Rascunho</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value="published"
                      checked={formData.status === "published"}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as "published" })}
                    />
                    <span>Publicado</span>
                  </label>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  disabled={uploading || selectedProducts.length < 2}
                  className="flex-1"
                >
                  {uploading ? "Criando bundle..." : "Criar Bundle"}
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
