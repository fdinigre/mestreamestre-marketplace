import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { CheckCircle, XCircle, Users, Package, DollarSign, ShoppingBag, AlertCircle, TrendingUp, Store } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function AdminDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [commissionInput, setCommissionInput] = useState("");
  const [salesPeriod, setSalesPeriod] = useState<"day" | "week" | "month" | "all">("month");
  
  const { data: stats, isLoading: statsLoading } = trpc.admin.getStats.useQuery();
  const { data: pendingProducts } = trpc.admin.getPendingProducts.useQuery();
  const { data: commission } = trpc.admin.getCommission.useQuery();
  const { data: sellers } = trpc.admin.getAllSellers.useQuery();
  const { data: salesReport } = trpc.admin.getSalesReport.useQuery({ period: salesPeriod });
  const { data: topProducts } = trpc.admin.getTopProducts.useQuery({ limit: 10 });
  const { data: userGrowth } = trpc.admin.getUserGrowthStats.useQuery();
  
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

        {/* Tabs */}
        <Tabs defaultValue="moderation" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="moderation">Moderação</TabsTrigger>
            <TabsTrigger value="sellers">Vendedores</TabsTrigger>
            <TabsTrigger value="sales">Vendas</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Configurações</TabsTrigger>
          </TabsList>

          {/* Moderation Tab */}
          <TabsContent value="moderation">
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
          </TabsContent>

          {/* Sellers Tab */}
          <TabsContent value="sellers">
            <Card>
              <CardHeader>
                <CardTitle>Gerenciamento de Vendedores</CardTitle>
                <CardDescription>{sellers?.length || 0} vendedores cadastrados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Nome</th>
                        <th className="text-left p-2">Email</th>
                        <th className="text-left p-2">Loja</th>
                        <th className="text-right p-2">Produtos</th>
                        <th className="text-right p-2">Vendas</th>
                        <th className="text-right p-2">Receita</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sellers?.map((seller) => (
                        <tr key={seller.id} className="border-b hover:bg-gray-50">
                          <td className="p-2">{seller.name || "Sem nome"}</td>
                          <td className="p-2 text-sm text-gray-600">{seller.email || "-"}</td>
                          <td className="p-2 text-sm">
                            {seller.storefrontSlug ? (
                              <Link href={`/loja/${seller.storefrontSlug}`}>
                                <a className="text-blue-600 hover:underline">{seller.storeName || seller.storefrontSlug}</a>
                              </Link>
                            ) : "-"}
                          </td>
                          <td className="p-2 text-right">{seller.productCount}</td>
                          <td className="p-2 text-right">{seller.totalSales}</td>
                          <td className="p-2 text-right font-medium">R$ {((seller.totalRevenue || 0) / 100).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sales Tab */}
          <TabsContent value="sales">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Relatório de Vendas</CardTitle>
                      <CardDescription>Análise de vendas por período</CardDescription>
                    </div>
                    <Select value={salesPeriod} onValueChange={(v: any) => setSalesPeriod(v)}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="day">Últimas 24h</SelectItem>
                        <SelectItem value="week">Última Semana</SelectItem>
                        <SelectItem value="month">Último Mês</SelectItem>
                        <SelectItem value="all">Todo Período</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-gray-600">Total de Vendas</p>
                      <p className="text-2xl font-bold text-blue-900">{salesReport?.totalSales || 0}</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <p className="text-sm text-gray-600">Receita Total</p>
                      <p className="text-2xl font-bold text-green-900">
                        R$ {((salesReport?.totalRevenue || 0) / 100).toFixed(2)}
                      </p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <p className="text-sm text-gray-600">Comissão Total</p>
                      <p className="text-2xl font-bold text-purple-900">
                        R$ {((salesReport?.totalCommission || 0) / 100).toFixed(2)}
                      </p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <p className="text-sm text-gray-600">Repasse aos Vendedores</p>
                      <p className="text-2xl font-bold text-orange-900">
                        R$ {((salesReport?.totalSellerAmount || 0) / 100).toFixed(2)}
                      </p>
                    </div>
                  </div>
                  
                  {salesReport && salesReport.sales && salesReport.sales.length > 0 && (
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={salesReport.sales.reverse()}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis yAxisId="left" />
                        <YAxis yAxisId="right" orientation="right" />
                        <Tooltip />
                        <Legend />
                        <Line yAxisId="left" type="monotone" dataKey="count" stroke="#3b82f6" name="Vendas" />
                        <Line 
                          yAxisId="right" 
                          type="monotone" 
                          dataKey={(data) => (data.revenue / 100).toFixed(2)} 
                          stroke="#10b981" 
                          name="Receita (R$)" 
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Produtos Mais Vendidos</CardTitle>
                  <CardDescription>Top 10 produtos do marketplace</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topProducts?.map((product, index) => (
                      <div key={product.id} className="flex items-center gap-4 p-3 border rounded-lg">
                        <div className="text-2xl font-bold text-gray-400 w-8">#{index + 1}</div>
                        {product.coverImageUrl && (
                          <img src={product.coverImageUrl} alt={product.title} className="w-16 h-16 object-cover rounded" />
                        )}
                        <div className="flex-1">
                          <h4 className="font-semibold">{product.title}</h4>
                          <p className="text-sm text-gray-600">
                            {product.price === 0 ? "Grátis" : `R$ ${(product.price / 100).toFixed(2)}`}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{product.salesCount} vendas</p>
                          <p className="text-sm text-gray-600">R$ {((product.revenue || 0) / 100).toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle>Crescimento de Usuários</CardTitle>
                <CardDescription>Novos usuários nos últimos 30 dias</CardDescription>
              </CardHeader>
              <CardContent>
                {userGrowth && userGrowth.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={userGrowth}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="count" fill="#3b82f6" name="Novos Usuários" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-center text-gray-500 py-8">Sem dados de crescimento</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Configurações do Marketplace</CardTitle>
                <CardDescription>Gerenciar configurações globais</CardDescription>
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
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
