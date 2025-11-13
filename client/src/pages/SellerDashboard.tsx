import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, BookOpen, Plus, TrendingUp, Layers } from "lucide-react";
import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";

export default function SellerDashboard() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const { data: products, isLoading } = trpc.products.myProducts.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      toast.error("Você precisa fazer login");
      window.location.href = getLoginUrl();
    } else if (!loading && user && user.accountType !== "seller" && user.accountType !== "both") {
      toast.error("Você precisa ser um vendedor para acessar esta página");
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

  const totalSales = products?.reduce((sum, p) => sum + p.salesCount, 0) || 0;
  const totalRevenue = products?.reduce((sum, p) => sum + (p.price * p.salesCount), 0) || 0;
  const publishedCount = products?.filter(p => p.status === "published").length || 0;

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
            
            <span className="text-sm text-gray-600">Olá, {user.name || "Professor(a)"}</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
            </Link>
            <h2 className="text-3xl font-bold mt-2">Minha Loja</h2>
          </div>
          <div className="flex gap-3">
            <Link href="/vendedor/analytics">
              <Button size="lg" variant="outline">
                Analytics
              </Button>
            </Link>
            <Link href="/vendedor/avaliacoes">
              <Button size="lg" variant="outline">
                Avaliações
              </Button>
            </Link>
            <Link href="/vendedor/configuracoes">
              <Button size="lg" variant="outline">
                Configurações
              </Button>
            </Link>
            <Link href="/vendedor/upload">
              <Button size="lg">
                <Plus className="w-5 h-5 mr-2" />
                Adicionar Produto
              </Button>
            </Link>
            <Link href="/vendedor/criar-bundle">
              <Button size="lg" variant="outline">
                <Layers className="w-5 h-5 mr-2" />
                Criar Bundle
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total de Vendas
              </CardTitle>
              <TrendingUp className="w-4 h-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{totalSales}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Receita Total
              </CardTitle>
              <TrendingUp className="w-4 h-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">
                R$ {(totalRevenue / 100).toFixed(2)}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Produtos Publicados
              </CardTitle>
              <BookOpen className="w-4 h-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{publishedCount}</div>
            </CardContent>
          </Card>
        </div>

        {/* Products List */}
        <Card>
          <CardHeader>
            <CardTitle>Meus Produtos</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto" />
                <p className="mt-4 text-gray-600">Carregando produtos...</p>
              </div>
            ) : products && products.length > 0 ? (
              <div className="space-y-4">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50"
                  >
                    {product.coverImageUrl ? (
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
                      <h3 className="font-semibold text-lg">{product.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-1">{product.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span className="font-medium text-blue-600">
                          R$ {(product.price / 100).toFixed(2)}
                        </span>
                        <span>{product.salesCount} vendas</span>
                        <span>{product.viewCount} visualizações</span>
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            product.status === "published"
                              ? "bg-green-100 text-green-800"
                              : product.status === "draft"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {product.status === "published"
                            ? "Publicado"
                            : product.status === "draft"
                            ? "Rascunho"
                            : "Arquivado"}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Link href={`/produto/${product.id}`}>
                        <Button variant="outline" size="sm">
                          Ver
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm" disabled>
                        Editar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 mb-4">Você ainda não tem produtos cadastrados</p>
                <Link href="/vendedor/novo-produto">
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Primeiro Produto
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
