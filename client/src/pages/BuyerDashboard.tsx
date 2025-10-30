import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, BookOpen, Download, ShoppingBag } from "lucide-react";
import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";

export default function BuyerDashboard() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const { data: purchases, isLoading } = trpc.purchases.myPurchases.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  // Get product details for each purchase
  const productIds = purchases?.map(p => p.productId) || [];
  const productQueries = trpc.useQueries((t) =>
    productIds.map((id) => t.products.getById({ id }))
  );

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      toast.error("Você precisa fazer login");
      window.location.href = getLoginUrl();
    } else if (!loading && user && user.accountType !== "buyer" && user.accountType !== "both") {
      toast.error("Você precisa ser um comprador para acessar esta página");
      setLocation("/");
    }
  }, [user, loading, isAuthenticated, setLocation]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        <p className="ml-4 text-gray-600">Carregando...</p>
      </div>
    );
  }

  const completedPurchases = purchases?.filter(p => p.status === "completed") || [];
  const totalSpent = completedPurchases.reduce((sum, p) => sum + p.amount, 0);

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
            
            <span className="text-sm text-gray-600">Olá, {user.name || "Professor(a)"}</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </Link>
          <h2 className="text-3xl font-bold mt-2">Minhas Compras</h2>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total de Compras
              </CardTitle>
              <ShoppingBag className="w-4 h-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{completedPurchases.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Investido
              </CardTitle>
              <ShoppingBag className="w-4 h-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">
                R$ {(totalSpent / 100).toFixed(2)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Purchases List */}
        <Card>
          <CardHeader>
            <CardTitle>Recursos Adquiridos</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto" />
              </div>
            ) : purchases && purchases.length > 0 ? (
              <div className="space-y-4">
                {purchases.map((purchase, index) => {
                  const product = productQueries[index]?.data;
                  
                  return (
                    <div
                      key={purchase.id}
                      className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50"
                    >
                      {product?.coverImageUrl ? (
                        <img
                          src={product.coverImageUrl}
                          alt={product.title}
                          className="w-20 h-20 object-cover rounded"
                        />
                      ) : (
                        <div className="w-20 h-20 bg-blue-100 rounded flex items-center justify-center">
                          <BookOpen className="w-8 h-8 text-blue-600" />
                        </div>
                      )}
                      
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">
                          {product?.title || "Carregando..."}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Comprado em {new Date(purchase.purchasedAt).toLocaleDateString("pt-BR")}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-sm">
                          <span className="font-medium text-blue-600">
                            R$ {(purchase.amount / 100).toFixed(2)}
                          </span>
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              purchase.status === "completed"
                                ? "bg-green-100 text-green-800"
                                : purchase.status === "pending"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {purchase.status === "completed"
                              ? "Concluído"
                              : purchase.status === "pending"
                              ? "Pendente"
                              : "Reembolsado"}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        {product && (
                          <Link href={`/produto/${product.id}`}>
                            <Button variant="outline" size="sm">
                              Ver Produto
                            </Button>
                          </Link>
                        )}
                        {purchase.status === "completed" && product && (
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => {
                              if (product.fileUrl) {
                                window.open(product.fileUrl, "_blank");
                              } else {
                                toast.error("Arquivo não disponível");
                              }
                            }}
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Baixar
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <ShoppingBag className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 mb-4">Você ainda não fez nenhuma compra</p>
                <Link href="/">
                  <Button>
                    Explorar Recursos
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
