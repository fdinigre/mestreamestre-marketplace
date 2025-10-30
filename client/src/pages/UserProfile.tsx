import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Heart, ShoppingBag, Package, User, Mail, Calendar } from "lucide-react";
import { Link } from "wouter";

export default function UserProfile() {
  const { user, loading, isAuthenticated } = useAuth();
  
  const { data: favorites, isLoading: favoritesLoading } = trpc.favorites.list.useQuery();
  const { data: purchases } = trpc.purchases.myPurchases.useQuery();
  const { data: userProducts } = trpc.products.myProducts.useQuery();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        <p className="ml-4 text-gray-600">Carregando...</p>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50">
        <Card className="w-full max-w-md mx-4">
          <CardHeader className="text-center">
            <CardTitle>Acesso Restrito</CardTitle>
            <CardDescription>Você precisa fazer login para ver seu perfil</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button asChild>
              <a href={getLoginUrl()}>Fazer Login</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <img src={APP_LOGO} alt={APP_TITLE} className="h-8 w-8" />
                <span className="text-xl font-bold text-gray-900">{APP_TITLE}</span>
              </a>
            </Link>
            <Link href="/">
              <Button variant="outline">Voltar ao Início</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center text-white text-3xl font-bold">
                {user.name?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {user.name || "Usuário"}
                </h1>
                <div className="flex flex-col gap-2 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>{user.email}</span>
                  </div>
                  {user.createdAt && (
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>Membro desde {formatDate(user.createdAt)}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <Heart className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="text-2xl font-bold text-blue-900">
                      {favorites?.length || 0}
                    </p>
                    <p className="text-sm text-gray-600">Favoritos</p>
                  </div>
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-8 h-8 text-green-600" />
                  <div>
                    <p className="text-2xl font-bold text-green-900">
                      {purchases?.length || 0}
                    </p>
                    <p className="text-sm text-gray-600">Compras</p>
                  </div>
                </div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <Package className="w-8 h-8 text-purple-600" />
                  <div>
                    <p className="text-2xl font-bold text-purple-900">
                      {userProducts?.length || 0}
                    </p>
                    <p className="text-sm text-gray-600">Produtos Criados</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="favorites" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="favorites">Produtos Favoritados</TabsTrigger>
            <TabsTrigger value="purchases">Minhas Compras</TabsTrigger>
          </TabsList>

          {/* Favorites Tab */}
          <TabsContent value="favorites">
            <Card>
              <CardHeader>
                <CardTitle>Produtos Favoritados</CardTitle>
                <CardDescription>
                  {favorites?.length || 0} produtos salvos nos seus favoritos
                </CardDescription>
              </CardHeader>
              <CardContent>
                {favoritesLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
                  </div>
                ) : favorites && favorites.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favorites.map((fav) => (
                      <Link key={fav.product.id} href={`/produto/${fav.product.id}`}>
                        <a className="block group">
                          <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="aspect-video bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
                              {fav.product.coverImageUrl ? (
                                <img
                                  src={fav.product.coverImageUrl}
                                  alt={fav.product.title}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <Package className="w-16 h-16 text-gray-400" />
                              )}
                            </div>
                            <CardContent className="p-4">
                              <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                                {fav.product.title}
                              </h3>
                              <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                                {fav.product.description}
                              </p>
                              <div className="flex items-center justify-between">
                                <span className="text-lg font-bold text-green-600">
                                  {fav.product.price === 0
                                    ? "Grátis"
                                    : `R$ ${(fav.product.price / 100).toFixed(2)}`}
                                </span>
                                <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                              </div>
                            </CardContent>
                          </Card>
                        </a>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">Você ainda não tem produtos favoritos</p>
                    <Link href="/buscar">
                      <Button>Explorar Produtos</Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Purchases Tab */}
          <TabsContent value="purchases">
            <Card>
              <CardHeader>
                <CardTitle>Minhas Compras</CardTitle>
                <CardDescription>
                  Histórico de {purchases?.length || 0} compras realizadas
                </CardDescription>
              </CardHeader>
              <CardContent>
                {purchases && purchases.length > 0 ? (
                  <div className="space-y-4">
                    {purchases.map((purchase) => (
                      <div
                        key={purchase.id}
                        className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="font-semibold text-lg">
                              Produto #{purchase.productId}
                            </div>
                            <p className="text-sm text-gray-600 mt-1">
                              Comprado em {formatDate(purchase.purchasedAt)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-green-600">
                              R$ {(purchase.amount / 100).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">Você ainda não fez nenhuma compra</p>
                    <Link href="/buscar">
                      <Button>Explorar Produtos</Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
