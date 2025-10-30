import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";

export default function Favorites() {
  const { user, isAuthenticated } = useAuth();
  
  const { data: favorites, isLoading } = trpc.favorites.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const utils = trpc.useUtils();

  const removeFromFavorites = trpc.favorites.remove.useMutation({
    onSuccess: () => {
      toast.success("Removido dos favoritos");
      utils.favorites.list.invalidate();
      utils.favorites.count.invalidate();
    },
  });

  const addToCart = trpc.cart.addItem.useMutation({
    onSuccess: () => {
      toast.success("Produto adicionado ao carrinho!");
      utils.cart.getItems.invalidate();
      utils.cart.getCount.invalidate();
    },
    onError: (error: any) => {
      toast.error(error.message || "Erro ao adicionar ao carrinho");
    },
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardContent className="p-8 text-center">
            <Heart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-2xl font-bold mb-4">Faça login para ver favoritos</h2>
            <a href={getLoginUrl()}>
              <Button>Entrar</Button>
            </a>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        <p className="ml-4 text-gray-600">Carregando favoritos...</p>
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
              <a className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                {APP_LOGO && <img src={APP_LOGO} alt={APP_TITLE} className="h-10 w-10 object-contain" />}
                <h1 className="text-2xl font-bold text-blue-900">{APP_TITLE}</h1>
              </a>
            </Link>
            
            <span className="text-sm text-gray-600">Olá, {user?.name || "Professor(a)"}</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Meus Favoritos</h1>
          <p className="text-gray-600">
            {favorites && favorites.length > 0
              ? `${favorites.length} ${favorites.length === 1 ? 'produto salvo' : 'produtos salvos'}`
              : 'Nenhum produto favoritado ainda'}
          </p>
        </div>

        {favorites && favorites.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((favorite) => (
              <Card key={favorite.id} className="hover:shadow-lg transition-shadow">
                <Link href={`/produto/${favorite.product.id}`}>
                  <a>
                    <CardHeader className="p-0">
                      {favorite.product.coverImageUrl ? (
                        <img
                          src={favorite.product.coverImageUrl}
                          alt={favorite.product.title}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                      ) : (
                        <div className="w-full h-48 bg-gradient-to-br from-blue-400 to-purple-500 rounded-t-lg flex items-center justify-center">
                          <span className="text-white text-6xl">📚</span>
                        </div>
                      )}
                    </CardHeader>
                  </a>
                </Link>

                <CardContent className="p-4">
                  <Link href={`/produto/${favorite.product.id}`}>
                    <a>
                      <CardTitle className="text-lg mb-2 hover:text-blue-600 transition-colors line-clamp-2">
                        {favorite.product.title}
                      </CardTitle>
                    </a>
                  </Link>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {favorite.product.description}
                  </p>
                </CardContent>

                <CardFooter className="flex flex-col gap-2 p-4 pt-0">
                  <div className="flex items-center justify-between w-full">
                    <span className="text-2xl font-bold text-blue-600">
                      {favorite.product.price === 0 ? (
                        <span className="text-green-600">Grátis</span>
                      ) : (
                        `R$ ${(favorite.product.price / 100).toFixed(2)}`
                      )}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFromFavorites.mutate({ productId: favorite.product.id })}
                      disabled={removeFromFavorites.isPending}
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </Button>
                  </div>

                  <Button
                    className="w-full"
                    onClick={() => addToCart.mutate({ productId: favorite.product.id })}
                    disabled={addToCart.isPending}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Adicionar ao Carrinho
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <Heart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Nenhum favorito ainda</h2>
              <p className="text-gray-600 mb-6">
                Salve produtos que você gostou clicando no ícone de coração
              </p>
              <Link href="/">
                <Button>Explorar Recursos</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
