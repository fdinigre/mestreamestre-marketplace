import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { CheckCircle, XCircle, Users, Package, DollarSign, ShoppingBag, AlertCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";

export default function AdminDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [commissionInput, setCommissionInput] = useState("");
  
  const { data: stats, isLoading: statsLoading } = trpc.admin.getStats.useQuery();
  const { data: pendingProducts } = trpc.admin.getPendingProducts.useQuery();
  const { data: commission } = trpc.admin.getCommission.useQuery();
  
  const utils = trpc.useUtils();
  
  const moderateProduct = trpc.admin.moderateProduct.useMutation({
    onSuccess: () => {
      toast.success("Produto moderado com sucesso");
      utils.admin.getPendingProducts.invalidate();
      utils.admin.getStats.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
  
  const updateCommission = trpc.admin.updateCommission.useMutation({
    onSuccess: () => {
      toast.success("Comissão atualizada com sucesso");
      utils.admin.getCommission.invalidate();
      setCommissionInput("");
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
            <h2 className="text-2xl font-bold mb-4">Acesso Restrito</h2>
            <a href={getLoginUrl()}>
              <Button>Fazer Login</Button>
            </a>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardContent className="p-8 text-center">
            <AlertCircle className="w-16 h-16 mx-auto text-red-500 mb-4" />
            <h2 className="text-2xl font-bold mb-2">Acesso Negado</h2>
            <p className="text-gray-600 mb-4">Você não tem permissão para acessar o painel administrativo.</p>
            <Link href="/">
              <Button>Voltar para Home</Button>
            </Link>
          </CardContent>
        </Card>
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
                <div>
                  <h1 className="text-2xl font-bold text-blue-900">{APP_TITLE}</h1>
                  <p className="text-sm text-gray-600">Painel Administrativo</p>
                </div>
              </a>
            </Link>
            
            <span className="text-sm text-gray-600">Admin: {user?.name}</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Usuários</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{statsLoading ? "..." : stats?.totalUsers || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Produtos</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{statsLoading ? "..." : stats?.totalProducts || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Vendas</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{statsLoading ? "..." : stats?.totalSales || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                R$ {statsLoading ? "..." : ((stats?.totalRevenue || 0) / 100).toFixed(2)}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Pending Products */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Produtos Pendentes de Moderação</CardTitle>
                <CardDescription>
                  {pendingProducts?.length || 0} produtos aguardando aprovação
                </CardDescription>
              </CardHeader>
              <CardContent>
                {pendingProducts && pendingProducts.length > 0 ? (
                  <div className="space-y-4">
                    {pendingProducts.map((product) => (
                      <div key={product.id} className="border rounded-lg p-4">
                        <div className="flex items-start gap-4">
                          {product.coverImageUrl && (
                            <img
                              src={product.coverImageUrl}
                              alt={product.title}
                              className="w-20 h-20 object-cover rounded"
                            />
                          )}
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg">{product.title}</h3>
                            <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
                            <p className="text-sm text-gray-500 mt-1">
                              Preço: {product.price === 0 ? "Grátis" : `R$ ${(product.price / 100).toFixed(2)}`}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex gap-2 mt-4">
                          <Button
                            size="sm"
                            onClick={() => moderateProduct.mutate({ productId: product.id, status: "approved" })}
                            disabled={moderateProduct.isPending}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Aprovar
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => {
                              const reason = prompt("Motivo da rejeição:");
                              if (reason) {
                                moderateProduct.mutate({ productId: product.id, status: "rejected", rejectionReason: reason });
                              }
                            }}
                            disabled={moderateProduct.isPending}
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Rejeitar
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-gray-500 py-8">Nenhum produto pendente</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Settings */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Configurações</CardTitle>
                <CardDescription>Gerenciar configurações do marketplace</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Comissão do Marketplace</Label>
                  <p className="text-sm text-gray-600 mb-2">
                    Atual: {commission?.percentage || 10}%
                  </p>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      placeholder="Nova comissão (%)"
                      value={commissionInput}
                      onChange={(e) => setCommissionInput(e.target.value)}
                    />
                    <Button
                      onClick={() => {
                        const value = parseInt(commissionInput);
                        if (!isNaN(value) && value >= 0 && value <= 100) {
                          updateCommission.mutate({ percentage: value });
                        } else {
                          toast.error("Valor inválido");
                        }
                      }}
                      disabled={updateCommission.isPending || !commissionInput}
                    >
                      Atualizar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
