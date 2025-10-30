import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, BookOpen, ShoppingCart, User, Download, Plus, Heart } from "lucide-react";
import ReviewList from "@/components/ReviewList";
import ReviewForm from "@/components/ReviewForm";
import { Link, useParams } from "wouter";
import { toast } from "sonner";

export default function ProductDetail() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const productId = parseInt(id || "0");
  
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
      utils.cart.getCount.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const toggleFavorite = trpc.favorites.add.useMutation({
    onSuccess: () => {
      toast.success("Adicionado aos favoritos!");
      utils.favorites.isFavorited.invalidate();
      utils.favorites.count.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const removeFavorite = trpc.favorites.remove.useMutation({
    onSuccess: () => {
      toast.success("Removido dos favoritos");
      utils.favorites.isFavorited.invalidate();
      utils.favorites.count.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleToggleFavorite = () => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }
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
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Produto não encontrado</h2>
          <Link href="/">
            <Button>Voltar para a página inicial</Button>
          </Link>
        </div>
      </div>
    );
  }



  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <div className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
                {APP_LOGO && <img src={APP_LOGO} alt={APP_TITLE} className="h-10 w-10 object-contain" />}
                <h1 className="text-2xl font-bold text-blue-900">{APP_TITLE}</h1>
              </div>
            </Link>
            
            <nav className="flex items-center gap-4">
              {isAuthenticated && user ? (
                <span className="text-sm text-gray-600">Olá, {user.name || "Professor(a)"}</span>
              ) : (
                <a href={getLoginUrl()}>
                  <Button size="sm">Entrar</Button>
                </a>
              )}
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Link href="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Product Image and Info */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                {product.coverImageUrl ? (
                  <img
                    src={product.coverImageUrl}
                    alt={product.title}
                    className="w-full h-96 object-cover rounded-lg mb-6"
                  />
                ) : (
                  <div className="w-full h-96 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center mb-6">
                    <BookOpen className="w-24 h-24 text-blue-600" />
                  </div>
                )}

                <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
                
                <div className="flex items-center gap-4 mb-6 text-sm text-gray-600">
                  {seller && (
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {seller.storefrontSlug ? (
                        <Link href={`/loja/${seller.storefrontSlug}`}>
                          <a className="text-blue-600 hover:underline font-medium">
                            {seller.storeName || seller.name}
                          </a>
                        </Link>
                      ) : (
                        <span>{seller.storeName || seller.name}</span>
                      )}
                    </div>
                  )}
                  {stats && stats.totalReviews > 0 && (
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-500">★</span>
                      <span>{stats.averageRating.toFixed(1)} ({stats.totalReviews} {stats.totalReviews === 1 ? 'avaliação' : 'avaliações'})</span>
                    </div>
                  )}
                  <span>{product.viewCount} visualizações</span>
                </div>

                <div className="prose max-w-none mb-6">
                  <h2 className="text-xl font-semibold mb-3">Descrição</h2>
                  <p className="text-gray-700 whitespace-pre-wrap">{product.description}</p>
                </div>

                {product.gradeLevel && (
                  <div className="mb-4">
                    <span className="font-semibold">Nível:</span> {product.gradeLevel}
                  </div>
                )}
                
                {product.subject && (
                  <div className="mb-4">
                    <span className="font-semibold">Disciplina:</span> {product.subject}
                  </div>
                )}
                
                {product.pageCount && (
                  <div className="mb-4">
                    <span className="font-semibold">Páginas:</span> {product.pageCount}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Review Form - Only for buyers who purchased */}
            {canReview?.canReview && (
              <div className="mt-6">
                <ReviewForm productId={productId} />
              </div>
            )}

            {/* Reviews List */}
            <div className="mt-6">
              <ReviewList productId={productId} />
            </div>
          </div>

          {/* Purchase Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-blue-600 mb-6">
                  {product.price === 0 ? (
                    <span className="text-green-600">Grátis</span>
                  ) : (
                    `R$ ${(product.price / 100).toFixed(2)}`
                  )}
                </div>

                {hasPurchased ? (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                    <p className="text-green-800 font-medium">Você já possui este recurso!</p>
                    <Link href="/comprador/dashboard">
                      <Button className="w-full mt-4" variant="outline">
                        Ver Minhas Compras
                      </Button>
                    </Link>
                  </div>
                ) : isAuthenticated ? (
                  <>
                    <Button 
                      className="w-full mb-3" 
                      size="lg"
                      onClick={() => addToCart.mutate({ productId })}
                      disabled={addToCart.isPending}
                    >
                      <Plus className="w-5 h-5 mr-2" />
                      {addToCart.isPending ? "Adicionando..." : "Adicionar ao Carrinho"}
                    </Button>
                    <Button
                      variant={isFavoritedData?.isFavorited ? "default" : "outline"}
                      className="w-full mb-4"
                      size="lg"
                      onClick={handleToggleFavorite}
                      disabled={toggleFavorite.isPending || removeFavorite.isPending}
                    >
                      <Heart 
                        className={`w-5 h-5 mr-2 ${isFavoritedData?.isFavorited ? 'fill-current' : ''}`} 
                      />
                      {isFavoritedData?.isFavorited ? "Remover dos Favoritos" : "Adicionar aos Favoritos"}
                    </Button>
                  </>
                ) : (
                  <a href={getLoginUrl()}>
                    <Button className="w-full mb-4" size="lg">
                      Entrar para Comprar
                    </Button>
                  </a>
                )}

                {/* Preview Download Button */}
                {product.previewFileUrl && (
                  <a href={product.previewFileUrl} download target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="w-full mb-4">
                      <Download className="w-4 h-4 mr-2" />
                      Baixar Preview Grátis
                    </Button>
                  </a>
                )}

                <div className="text-sm text-gray-600 space-y-2">
                  <p>✓ Download instantâneo</p>
                  <p>✓ Acesso vitalício</p>
                  <p>✓ Suporte do vendedor</p>
                  {product.previewFileUrl && <p>✓ Preview gratuito disponível</p>}
                </div>

                <div className="mt-6 pt-6 border-t">
                  <p className="text-sm text-gray-600">
                    {product.salesCount} vendas realizadas
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
