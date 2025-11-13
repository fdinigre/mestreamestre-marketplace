import { useAuth } from "@/_core/hooks/useAuth";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { BookOpen, GraduationCap, Search, User, ShoppingCart, Store, Bell, Heart, ArrowRight, Loader2, ChevronLeft, ChevronRight, Star, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();
  
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [previewProduct, setPreviewProduct] = useState<any | null>(null);
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/buscar?q=${encodeURIComponent(searchQuery)}`);
    } else {
      setLocation('/buscar');
    }
  };
  
  const toggleFavoriteMutation = trpc.favorites.add.useMutation({
    onSuccess: () => {
      toast.success("Favorito adicionado!");
    },
    onError: () => {
      toast.error("Erro ao adicionar favorito");
    },
  });
  
  const removeFavoriteMutation = trpc.favorites.remove.useMutation({
    onSuccess: () => {
      toast.success("Favorito removido!");
    },
    onError: () => {
      toast.error("Erro ao remover favorito");
    },
  });
  
  const handleToggleFavorite = (productId: number) => {
    if (!isAuthenticated) {
      toast.error("Faça login para favoritar produtos");
      return;
    }
    
    const isFavorited = favorites.has(productId);
    
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (isFavorited) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
    
    if (isFavorited) {
      removeFavoriteMutation.mutate({ productId });
    } else {
      toggleFavoriteMutation.mutate({ productId });
    }
  };
  const { data: cartCount } = trpc.cart.getCount.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const { data: notificationCount } = trpc.notifications.unreadCount.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const { data: favoritesCount } = trpc.favorites.count.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const { data: products, isLoading: isLoadingProducts } = trpc.products.list.useQuery({ limit: 12 });
  
  // Debug: log products data
  if (products && products.length > 0) {
    console.log('Products data:', products[0]);
  }
  const { data: categories } = trpc.categories.list.useQuery();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-white">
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
              <Link href="/sobre">
                <Button variant="ghost" size="sm" className="text-gray-700 hover:text-blue-600">
                  Sobre
                </Button>
              </Link>
              <Link href="/faq">
                <Button variant="ghost" size="sm" className="text-gray-700 hover:text-blue-600">
                  FAQ
                </Button>
              </Link>
              
              {isAuthenticated && user ? (
                <>
                  <Link href="/notificacoes">
                    <Button variant="ghost" size="sm" className="relative">
                      <Bell className="w-5 h-5" />
                      {notificationCount && notificationCount.count > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {notificationCount.count}
                        </span>
                      )}
                    </Button>
                  </Link>
                  <Link href="/favoritos">
                    <Button variant="ghost" size="sm" className="relative">
                      <Heart className="w-5 h-5" />
                      {favoritesCount && favoritesCount.count > 0 && (
                        <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {favoritesCount.count}
                        </span>
                      )}
                    </Button>
                  </Link>
                  <Link href="/carrinho">
                    <Button variant="outline" size="sm" className="relative">
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Carrinho
                      {cartCount && cartCount.count > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {cartCount.count}
                        </span>
                      )}
                    </Button>
                  </Link>
                  {user.accountType === "seller" || user.accountType === "both" ? (
                    <Link href="/vendedor/dashboard">
                      <Button variant="outline" size="sm">
                        <Store className="w-4 h-4 mr-2" />
                        Minha Loja
                      </Button>
                    </Link>
                  ) : (
                    <Link href="/comprador/dashboard">
                      <Button variant="outline" size="sm">
                        <User className="w-4 h-4 mr-2" />
                        Minhas Compras
                      </Button>
                    </Link>
                  )}
                  
                  {!user.accountType && (
                    <Link href="/configurar-conta">
                      <Button size="sm">Configurar Conta</Button>
                    </Link>
                  )}
                  
                  <Link href="/perfil">
                    <Button variant="ghost" size="sm" className="text-sm text-gray-600 hover:text-gray-900">
                      Olá, {user.name || "Professor(a)"}
                    </Button>
                  </Link>
                </>
              ) : (
                <a href={getLoginUrl()}>
                  <Button size="sm">Entrar</Button>
                </a>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Categories */}
      {categories && categories.length > 0 && (
        <section className="py-3 bg-white border-b sticky top-[73px] z-40 shadow-sm">
          <div className="container mx-auto px-4">
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {categories.slice(0, 10).map((category) => (
                <Button
                  key={category.id}
                  variant="outline"
                  size="sm"
                  className="whitespace-nowrap"
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-teal-700 to-blue-800 text-white py-16 overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(/hero-classroom.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-teal-700/90 to-blue-800/90" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          {/* Logo Icon */}
          <div className="flex justify-center mb-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-full p-3">
              <GraduationCap className="w-12 h-12" />
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Compartilhando <span className="text-yellow-300">Saberes</span>,<br />
            Multiplicando <span className="text-yellow-300">Impactos</span>
          </h2>
          <p className="text-lg md:text-xl mb-6 max-w-3xl mx-auto leading-relaxed">
            Descubra recursos digitais incríveis criados por educadores, para educadores. 
            De planos de aula a decorações de sala - encontre tudo que você precisa para inspirar o aprendizado.
          </p>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder='Exemplos: "planos de aula matemática 5º ano", "atividades de alfabetização para imprimir"...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-32 py-6 text-lg bg-white text-gray-900 border-2 border-white focus:border-blue-300 rounded-lg shadow-xl"
              />
              <Button
                type="submit"
                size="lg"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-600 hover:bg-green-700 shadow-lg"
              >
                Buscar
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </form>
          
          <Link href="/buscar">
            <Button variant="link" className="text-white hover:text-yellow-300 text-lg">
              Busca avançada →
            </Button>
          </Link>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <Link href="/buscar">
              <Button size="lg" className="bg-teal-900 hover:bg-teal-800 text-white px-8 py-6 text-lg shadow-xl">
                <Search className="w-5 h-5 mr-2" />
                Explorar Produtos
              </Button>
            </Link>
            <Link href="/vender">
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-teal-900 px-8 py-6 text-lg shadow-xl">
                <Store className="w-5 h-5 mr-2" />
                Começar a Vender
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Carousel */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Produtos em Destaque</h2>
            <Link href="/buscar">
              <Button variant="outline" className="gap-2">
                Ver Todos
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          
          {isLoadingProducts ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
            </div>
          ) : products && products.length > 0 ? (
            <div className="relative group">
              {/* Carousel Container */}
              <div className="overflow-x-auto scrollbar-hide scroll-smooth" id="featured-carousel">
                <div className="flex gap-6 pb-4">
                  {products.slice(0, 8).map((product) => (
                    <div key={product.id} className="flex-none w-[280px]">
                      <Card className="h-full hover:shadow-xl transition-all duration-300 group/card relative overflow-hidden">
                        {/* Heart Icon for Favorites */}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            handleToggleFavorite(product.id);
                          }}
                          className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover/card:opacity-100 transition-opacity shadow-lg hover:scale-110"
                        >
                          <Heart
                            className={`w-5 h-5 ${
                              favorites.has(product.id)
                                ? "fill-red-500 text-red-500"
                                : "text-gray-600"
                            }`}
                          />
                        </button>

                          <CardContent className="p-0 cursor-pointer" onClick={() => window.location.href = `/produto/${product.id}`}>
                            {/* Product Image */}
                            <div className="aspect-[4/3] bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center overflow-hidden">
                              {product.coverImageUrl ? (
                                <img
                                  src={product.coverImageUrl}
                                  alt={product.title}
                                  className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300"
                                />
                              ) : (
                                <BookOpen className="w-16 h-16 text-blue-400" />
                              )}
                            </div>

                            {/* Product Info */}
                            <div className="p-4">
                              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[3rem]">
                                {product.title}
                              </h3>
                              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                                {product.description}
                              </p>
                              
                              {/* Seller Info */}
                              {(product.seller_name || product.seller_storeName) && product.seller_storefrontSlug && (
                                <Link href={`/loja/${product.seller_storefrontSlug}`}>
                                  <div 
                                    className="flex items-center gap-2 mb-2 hover:text-blue-600 transition-colors cursor-pointer"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    {product.seller_profileImageUrl ? (
                                      <img 
                                        src={product.seller_profileImageUrl} 
                                        alt={product.seller_storeName || product.seller_name || ''}
                                        className="w-5 h-5 rounded-full object-cover"
                                      />
                                    ) : (
                                      <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center">
                                        <User className="w-3 h-3 text-gray-500" />
                                      </div>
                                    )}
                                    <p className="text-xs text-gray-600">
                                      Por: {product.seller_storeName || product.seller_name}
                                    </p>
                                  </div>
                                </Link>
                              )}

                              {/* Star Rating */}
                              <div className="flex items-center gap-1 mb-3">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star
                                    key={star}
                                    className={`w-4 h-4 ${
                                      star <= Math.round(Number(product.averageRating) || 0)
                                        ? "fill-yellow-400 text-yellow-400"
                                        : "fill-gray-200 text-gray-200"
                                    }`}
                                  />
                                ))}
                                <span className="text-sm text-gray-600 ml-1">
                                  {product.averageRating ? Number(product.averageRating).toFixed(1) : "0.0"}
                                  <span className="text-gray-400 ml-1">({Number(product.reviewCount) || 0})</span>
                                </span>
                              </div>

                              {/* Price and Sales */}
                              <div className="flex items-center justify-between mb-3">
                                <div>
                                  {product.price > 0 ? (
                                    <span className="text-xl font-bold text-teal-600">
                                      R$ {product.price.toFixed(2)}
                                    </span>
                                  ) : (
                                    <span className="text-xl font-bold text-green-600">Grátis</span>
                                  )}
                                </div>
                                <span className="text-xs text-gray-500">
                                  {product.salesCount || 0} vendas
                                </span>
                              </div>

                              {/* Preview Button */}
                              {product.previewFileUrl && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="w-full"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setPreviewProduct(product);
                                  }}
                                >
                                  <Eye className="w-4 h-4 mr-2" />
                                  Pré-visualizar
                                </Button>
                              )}
                            </div>
                          </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Navigation Arrows */}
              <button
                onClick={() => {
                  const carousel = document.getElementById('featured-carousel');
                  if (carousel) carousel.scrollBy({ left: -300, behavior: 'smooth' });
                }}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-3 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-50"
              >
                <ChevronLeft className="w-6 h-6 text-gray-700" />
              </button>
              <button
                onClick={() => {
                  const carousel = document.getElementById('featured-carousel');
                  if (carousel) carousel.scrollBy({ left: 300, behavior: 'smooth' });
                }}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-3 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-50"
              >
                <ChevronRight className="w-6 h-6 text-gray-700" />
              </button>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              Nenhum produto em destaque no momento
            </div>
          )}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Benefit 1: Quality Resources */}
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                <BookOpen className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Recursos de Qualidade</h3>
              <p className="text-gray-600 leading-relaxed">
                Produtos digitais selecionados feitos por professores experientes
              </p>
            </div>

            {/* Benefit 2: Active Community */}
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="bg-gradient-to-br from-teal-500 to-teal-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                <User className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Comunidade Ativa</h3>
              <p className="text-gray-600 leading-relaxed">
                Conecte-se com educadores do Brasil todo e compartilhe sua expertise
              </p>
            </div>

            {/* Benefit 3: Instant Download */}
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Download Instantâneo</h3>
              <p className="text-gray-600 leading-relaxed">
                Baixe seus recursos imediatamente e comece a usá-los hoje mesmo
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* Products Grid */}
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-gray-900">Recursos em Destaque</h3>
            <BookOpen className="w-6 h-6 text-blue-600" />
          </div>

          {isLoadingProducts ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-48 bg-gray-200 rounded-t-lg" />
                  <CardHeader>
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                  </CardHeader>
                  <CardContent>
                    <div className="h-3 bg-gray-200 rounded w-full mb-2" />
                    <div className="h-3 bg-gray-200 rounded w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : products && products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="hover:shadow-lg transition-shadow h-full flex flex-col relative group">
                  <Link href={`/produto/${product.id}`}>
                    {product.coverImageUrl ? (
                      <div className="h-48 overflow-hidden rounded-t-lg bg-gray-100 cursor-pointer">
                        <img
                          src={product.coverImageUrl}
                          alt={product.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-t-lg flex items-center justify-center cursor-pointer">
                        <BookOpen className="w-12 h-12 text-blue-600" />
                      </div>
                    )}
                  </Link>
                  
                  {/* Favorite Heart Icon */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (!isAuthenticated) {
                        window.location.href = getLoginUrl();
                      } else {
                        // TODO: Implement toggle favorite
                        toast.info("Funcionalidade de favoritos em desenvolvimento");
                      }
                    }}
                    className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white rounded-full shadow-md transition-all z-10 opacity-0 group-hover:opacity-100"
                  >
                    <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors" />
                  </button>
                  
                  <Link href={`/produto/${product.id}`}>
                    <CardHeader className="flex-1 cursor-pointer">
                      <CardTitle className="text-lg line-clamp-2">{product.title}</CardTitle>
                      <p className="text-sm text-gray-600 line-clamp-2 mt-2">
                        {product.description}
                      </p>
                      {(product.seller_name || product.seller_storeName) && product.seller_storefrontSlug && (
                        <Link href={`/loja/${product.seller_storefrontSlug}`}>
                          <div className="flex items-center gap-2 mt-2 hover:text-blue-600 transition-colors cursor-pointer">
                            {product.seller_profileImageUrl ? (
                              <img 
                                src={product.seller_profileImageUrl} 
                                alt={product.seller_storeName || product.seller_name || ''}
                                className="w-5 h-5 rounded-full object-cover"
                              />
                            ) : (
                              <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center">
                                <User className="w-3 h-3 text-gray-500" />
                              </div>
                            )}
                            <p className="text-xs text-gray-600">
                              Por: {product.seller_storeName || product.seller_name}
                            </p>
                          </div>
                        </Link>
                      )}
                    </CardHeader>
                    
                    <CardFooter className="flex items-center justify-between pt-0 cursor-pointer">
                      <span className="text-2xl font-bold text-blue-600">
                        {product.price === 0 ? (
                          <span className="text-green-600">Grátis</span>
                        ) : (
                          `R$ ${(product.price / 100).toFixed(2)}`
                        )}
                      </span>
                      <div className="text-xs text-gray-500">
                        {product.salesCount} vendas
                      </div>
                    </CardFooter>
                  </Link>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600">Nenhum produto disponível no momento.</p>
            </div>
          )}
        </div>
      </main>

      {/* Preview Modal */}
      <Dialog open={!!previewProduct} onOpenChange={() => setPreviewProduct(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>{previewProduct?.title}</DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            {previewProduct?.previewFileUrl ? (
              <div className="w-full h-[70vh] border rounded-lg overflow-hidden">
                <iframe
                  src={previewProduct.previewFileUrl}
                  className="w-full h-full"
                  title="Pré-visualização do produto"
                />
              </div>
            ) : (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600">Prévia não disponível para este produto.</p>
              </div>
            )}
          </div>
          <div className="mt-4 flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setPreviewProduct(null)}>
              Fechar
            </Button>
            <Link href={`/produto/${previewProduct?.id}`}>
              <Button>
                Ver Detalhes Completos
              </Button>
            </Link>
          </div>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400">
              © 2025 {APP_TITLE}. Marketplace de recursos educacionais criado por professores para professores.
            </p>
            <Link href="/sobre" className="text-gray-400 hover:text-white transition-colors">
              Sobre
            </Link>
            <span className="text-gray-600 mx-2">•</span>
            <Link href="/faq" className="text-gray-400 hover:text-white transition-colors">
              Perguntas Frequentes (FAQ)
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
