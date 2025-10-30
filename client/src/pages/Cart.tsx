import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { BookOpen, ShoppingCart, Trash2, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";

export default function Cart() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  
  const { data: cartItems, isLoading } = trpc.cart.getItems.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const utils = trpc.useUtils();

  const removeItem = trpc.cart.removeItem.useMutation({
    onSuccess: () => {
      toast.success("Item removido do carrinho");
      utils.cart.getItems.invalidate();
      utils.cart.getCount.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const checkout = trpc.cart.checkout.useMutation({
    onSuccess: (data) => {
      toast.success(`Compra realizada! ${data.itemCount} ${data.itemCount === 1 ? 'produto adquirido' : 'produtos adquiridos'}`);
      utils.cart.getItems.invalidate();
      utils.cart.getCount.invalidate();
      utils.purchases.myPurchases.invalidate();
      setLocation("/comprador/dashboard");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardContent className="p-8 text-center">
            <ShoppingCart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-2xl font-bold mb-4">Faça login para acessar o carrinho</h2>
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
        <p className="ml-4 text-gray-600">Carregando carrinho...</p>
      </div>
    );
  }

  const total = cartItems?.reduce((sum, item) => sum + item.product.price, 0) || 0;
  const hasFreeItems = cartItems?.some(item => item.product.price === 0);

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

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Carrinho de Compras</h1>
          <p className="text-gray-600">
            {cartItems && cartItems.length > 0
              ? `${cartItems.length} ${cartItems.length === 1 ? 'item' : 'itens'} no carrinho`
              : 'Seu carrinho está vazio'}
          </p>
        </div>

        {cartItems && cartItems.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      {item.product.coverImageUrl ? (
                        <img
                          src={item.product.coverImageUrl}
                          alt={item.product.title}
                          className="w-24 h-24 object-cover rounded"
                        />
                      ) : (
                        <div className="w-24 h-24 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
                          <BookOpen className="w-8 h-8 text-blue-600" />
                        </div>
                      )}

                      <div className="flex-1">
                        <Link href={`/produto/${item.product.id}`}>
                          <h3 className="font-semibold text-lg hover:text-blue-600 cursor-pointer">
                            {item.product.title}
                          </h3>
                        </Link>
                        <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                          {item.product.description}
                        </p>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="text-xl font-bold text-green-600">
                            {item.product.price === 0 ? (
                              <span className="text-blue-600">Grátis</span>
                            ) : (
                              `R$ ${(item.product.price / 100).toFixed(2)}`
                            )}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeItem.mutate({ productId: item.productId })}
                            disabled={removeItem.isPending}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Remover
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Resumo do Pedido</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium">
                        {total === 0 ? 'Grátis' : `R$ ${(total / 100).toFixed(2)}`}
                      </span>
                    </div>
                    {hasFreeItems && total > 0 && (
                      <p className="text-xs text-blue-600">
                        * Inclui itens gratuitos
                      </p>
                    )}
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between mb-4">
                      <span className="font-semibold">Total</span>
                      <span className="text-2xl font-bold text-green-600">
                        {total === 0 ? 'Grátis' : `R$ ${(total / 100).toFixed(2)}`}
                      </span>
                    </div>

                    <Button
                      className="w-full"
                      size="lg"
                      onClick={() => checkout.mutate()}
                      disabled={checkout.isPending}
                    >
                      {checkout.isPending ? "Processando..." : total === 0 ? "Obter Recursos" : "Finalizar Compra"}
                    </Button>

                    <p className="text-xs text-gray-500 mt-3 text-center">
                      {total === 0
                        ? "Os recursos gratuitos serão adicionados à sua biblioteca"
                        : "Ao finalizar, você terá acesso imediato aos arquivos"}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <ShoppingCart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Seu carrinho está vazio</h2>
              <p className="text-gray-600 mb-6">
                Explore nosso marketplace e adicione recursos ao carrinho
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
