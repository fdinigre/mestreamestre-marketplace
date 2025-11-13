import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, BookOpen, ShoppingCart, User, Download, Plus, Heart, Star, Eye } from "lucide-react";
import { useState } from "react";
import { RESOURCE_TYPES, EDUCATION_LEVELS, SUBJECTS, SPECIFIC_GRADES } from "@shared/bncc-constants";
import SiteHeader from "@/components/SiteHeader";
import ReviewList from "@/components/ReviewList";
import ReviewForm from "@/components/ReviewForm";
import { Link, useParams } from "wouter";
import { toast } from "sonner";

// Helper functions to format labels
const formatResourceType = (value: string) => {
  const type = RESOURCE_TYPES.find(t => t.value === value);
  return type ? type.label : value;
};

const formatEducationLevel = (value: string) => {
  const level = EDUCATION_LEVELS.find(l => l.value === value);
  return level ? level.label : value.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase());
};

const formatSubject = (value: string) => {
  const subject = SUBJECTS.find(s => s.value === value);
  return subject ? subject.label : value;
};

const formatGrade = (value: string) => {
  const grade = SPECIFIC_GRADES.find(g => g.value === value);
  return grade ? grade.label : value.replace(/_/g, ' ');
};

const formatFileType = (value: string) => {
  const types: Record<string, string> = {
    'pdf': 'PDF',
    'doc': 'Word (DOC)',
    'docx': 'Word (DOCX)',
    'ppt': 'PowerPoint (PPT)',
    'pptx': 'PowerPoint (PPTX)',
    'xls': 'Excel (XLS)',
    'xlsx': 'Excel (XLSX)',
    'zip': 'Arquivo ZIP',
    'rar': 'Arquivo RAR',
    'jpg': 'Imagem JPG',
    'jpeg': 'Imagem JPEG',
    'png': 'Imagem PNG',
  };
  return types[value.toLowerCase()] || value.toUpperCase();
};

export default function ProductDetail() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const productId = parseInt(id || "0");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("details");
  
  const { data: product, isLoading } = trpc.products.getById.useQuery({ id: productId });
  const { data: seller } = trpc.user.getById.useQuery(
    { id: product?.sellerId || 0 },
    { enabled: !!product?.sellerId }
  );
  const { data: stats } = trpc.reviews.getStats.useQuery({ productId });
  const { data: hasPurchased } = trpc.purchases.checkPurchased.useQuery(
    { productId },
    { enabled: isAuthenticated }
  );
  const { data: canReview } = trpc.reviews.canUserReview.useQuery(
    { productId },
    { enabled: isAuthenticated }
  );
  const { data: isFavoritedData } = trpc.favorites.isFavorited.useQuery(
    { productId },
    { enabled: isAuthenticated }
  );

  const utils = trpc.useUtils();
  const addToCart = trpc.cart.addItem.useMutation({
    onSuccess: () => {
      toast.success("Produto adicionado ao carrinho!");
      utils.cart.getItems.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Erro ao adicionar ao carrinho");
    },
  });

  const toggleFavorite = trpc.favorites.add.useMutation({
    onSuccess: () => {
      toast.success("Adicionado aos favoritos!");
      utils.favorites.isFavorited.invalidate({ productId });
      utils.favorites.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Erro ao adicionar aos favoritos");
    },
  });

  const removeFavorite = trpc.favorites.remove.useMutation({
    onSuccess: () => {
      toast.success("Removido dos favoritos!");
      utils.favorites.isFavorited.invalidate({ productId });
      utils.favorites.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Erro ao remover dos favoritos");
    },
  });

  const handleToggleFavorite = () => {
    if (isFavoritedData?.isFavorited) {
      removeFavorite.mutate({ productId });
    } else {
      toggleFavorite.mutate({ productId });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        <p className="ml-4 text-gray-600">Carregando produto...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Produto não encontrado</h1>
        <Link href="/">
          <Button>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar para Home
          </Button>
        </Link>
      </div>
    );
  }

  const images = product.coverImages 
    ? JSON.parse(product.coverImages) 
    : product.coverImageUrl 
    ? [product.coverImageUrl] 
    : [];

  const tags = product.tags ? JSON.parse(product.tags) : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader />

      <main className="container mx-auto px-4 py-8">
        <Link href="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </Link>

        {/* Top Section: Image Gallery + Sidebar */}
        <div className="grid lg:grid-cols-[300px_1fr_400px] gap-8 mb-12">
          {/* Left: Vertical Image Gallery */}
          <div className="space-y-4">
            {/* Thumbnail List (Vertical) */}
            {images.length > 1 && (
              <div className="space-y-2">
                {images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-full aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      idx === currentImageIndex
                        ? "border-blue-500 ring-2 ring-blue-200"
                        : "border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Center: Main Image */}
          <div className="space-y-4">
            {images.length > 0 ? (
              <div className="bg-white rounded-lg border-2 border-gray-200 overflow-hidden">
                <img
                  src={images[currentImageIndex]}
                  alt={`${product.title} - Imagem ${currentImageIndex + 1}`}
                  className="w-full aspect-square object-cover"
                />
              </div>
            ) : (
              <div className="w-full aspect-square bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                <BookOpen className="w-24 h-24 text-blue-600" />
              </div>
            )}

            {/* Preview Button */}
            {product.previewFileUrl && (
              <a href={product.previewFileUrl} download target="_blank" rel="noopener noreferrer" className="block">
                <Button variant="outline" size="lg" className="w-full border-2">
                  <Eye className="w-5 h-5 mr-2" />
                  Ver Amostra
                </Button>
              </a>
            )}
          </div>

          {/* Right: Sidebar */}
          <div className="space-y-6">
            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>

            {/* Rating */}
            {stats && stats.totalReviews > 0 && (
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-5 h-5 ${
                        star <= Math.round(stats.averageRating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-semibold">{stats.averageRating.toFixed(1)}</span>
                <span className="text-gray-600">({stats.totalReviews} {stats.totalReviews === 1 ? 'avaliação' : 'avaliações'})</span>
              </div>
            )}

            {/* Seller Info */}
            {seller && (
              <div className="flex items-center gap-3 py-4 border-y">
                {seller.profileImageUrl ? (
                  <img
                    src={seller.profileImageUrl}
                    alt={seller.name || "Vendedor"}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                )}
                <div className="flex-1">
                  {seller.storefrontSlug ? (
                    <Link href={`/loja/${seller.storefrontSlug}`}>
                      <span className="font-semibold text-gray-900 hover:text-blue-600 cursor-pointer">
                        {seller.storeName || seller.name}
                      </span>
                    </Link>
                  ) : (
                    <span className="font-semibold text-gray-900">{seller.storeName || seller.name}</span>
                  )}
                  <p className="text-sm text-gray-600">{seller.followerCount || 0} Seguidores</p>
                </div>
                <Button variant="outline" size="sm">
                  <Star className="w-4 h-4 mr-1" />
                  Seguir
                </Button>
              </div>
            )}

            {/* Price */}
            <div className="text-4xl font-bold text-gray-900">
              {product.price === 0 ? (
                <span className="text-green-600">Grátis</span>
              ) : (
                `R$ ${(product.price / 100).toFixed(2)}`
              )}
            </div>

            {/* Action Buttons */}
            {hasPurchased ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800 font-medium mb-3">Você já possui este recurso!</p>
                <Link href="/comprador/dashboard">
                  <Button className="w-full" variant="outline">
                    Ver Minhas Compras
                  </Button>
                </Link>
              </div>
            ) : isAuthenticated ? (
              <div className="space-y-3">
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700" 
                  size="lg"
                  onClick={() => addToCart.mutate({ productId })}
                  disabled={addToCart.isPending}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {addToCart.isPending ? "Adicionando..." : "Adicionar ao Carrinho"}
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  size="lg"
                  onClick={handleToggleFavorite}
                  disabled={toggleFavorite.isPending || removeFavorite.isPending}
                >
                  <Heart 
                    className={`w-5 h-5 mr-2 ${isFavoritedData?.isFavorited ? 'fill-current text-red-500' : ''}`} 
                  />
                  Lista de Desejos
                </Button>
              </div>
            ) : (
              <a href={getLoginUrl()}>
                <Button className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
                  Entrar para Comprar
                </Button>
              </a>
            )}

            {/* Tabs: Details & What's Included */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="details">Detalhes</TabsTrigger>
                <TabsTrigger value="included">O que está incluído</TabsTrigger>
              </TabsList>
              
              <TabsContent value="details" className="space-y-4 mt-4">
                <div className="space-y-3 text-sm">
                  {product.specificGrade && (
                    <div className="flex justify-between py-2 border-b">
                      <span className="font-semibold text-gray-700">Ano/Série</span>
                      <span className="text-gray-900 text-right">
                        {product.specificGrade.split(',').map((g: string) => formatGrade(g.trim())).join(', ')}
                      </span>
                    </div>
                  )}
                  {product.subject && (
                    <div className="flex justify-between py-2 border-b">
                      <span className="font-semibold text-gray-700">Disciplina</span>
                      <span className="text-gray-900 text-right">
                        {product.subject.split(',').map((s: string) => formatSubject(s.trim())).join(', ')}
                      </span>
                    </div>
                  )}
                  
                  {/* BNCC Competencies and Skills */}
                  {(product.bnccCompetencies || product.experienceFields || product.themes) && (
                    <div className="py-2 border-b">
                      <span className="font-semibold text-gray-700 block mb-2">Competências e Habilidades BNCC</span>
                      <div className="space-y-2">
                        {product.bnccCompetencies && (
                          <div>
                            <span className="text-xs text-gray-600 block mb-1">Competências:</span>
                            <div className="flex flex-wrap gap-1">
                              {product.bnccCompetencies.split(',').map((comp: string, idx: number) => (
                                <span key={idx} className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded text-xs">
                                  {comp.trim()}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        {product.experienceFields && (
                          <div>
                            <span className="text-xs text-gray-600 block mb-1">Campos de Experiência:</span>
                            <div className="flex flex-wrap gap-1">
                              {product.experienceFields.split(',').map((field: string, idx: number) => (
                                <span key={idx} className="bg-teal-100 text-teal-800 px-2 py-0.5 rounded text-xs">
                                  {field.trim()}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        {product.themes && (
                          <div>
                            <span className="text-xs text-gray-600 block mb-1">Temas:</span>
                            <div className="flex flex-wrap gap-1">
                              {product.themes.split(',').map((theme: string, idx: number) => (
                                <span key={idx} className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-xs">
                                  {theme.trim()}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {tags.length > 0 && (
                    <div className="py-2 border-b">
                      <span className="font-semibold text-gray-700 block mb-2">Tags</span>
                      <div className="flex flex-wrap gap-2">
                        {tags.map((tag: string, idx: number) => (
                          <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="included" className="space-y-4 mt-4">
                <div className="space-y-3 text-sm">
                  {product.resourceType && (
                    <div className="flex justify-between py-2 border-b">
                      <span className="font-semibold text-gray-700">Tipo de Recurso</span>
                      <span className="text-gray-900 text-right">
                        {product.resourceType.split(',').map((type: string) => type.trim()).join(', ')}
                      </span>
                    </div>
                  )}
                  {product.fileType && (
                    <div className="flex justify-between py-2 border-b">
                      <span className="font-semibold text-gray-700">Formato do Arquivo</span>
                      <span className="text-gray-900">{formatFileType(product.fileType)}</span>
                    </div>
                  )}
                  {product.pageCount && (
                    <div className="flex justify-between py-2 border-b">
                      <span className="font-semibold text-gray-700">Número de Páginas</span>
                      <span className="text-gray-900">{product.pageCount}</span>
                    </div>
                  )}
                  {product.hasAnswerKey !== undefined && (
                    <div className="flex justify-between py-2 border-b">
                      <span className="font-semibold text-gray-700">Gabarito</span>
                      <span className="text-gray-900">{product.hasAnswerKey ? 'Sim' : 'Não'}</span>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Description Section (Full Width) */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-4">Descrição do Produto</h2>
            <div className="prose max-w-none">
              <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{product.description}</p>
            </div>
          </CardContent>
        </Card>

        {/* Reviews Section (Full Width) */}
        <Card>
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-6">Avaliações</h2>
            
            {/* Review Form - Only for buyers who purchased */}
            {canReview?.canReview && (
              <div className="mb-8">
                <ReviewForm productId={productId} />
              </div>
            )}

            {/* Reviews List */}
            <ReviewList productId={productId} />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
