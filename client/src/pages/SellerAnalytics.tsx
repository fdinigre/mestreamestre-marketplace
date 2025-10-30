import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TrendingUp, DollarSign, Eye, ShoppingCart, BarChart3 } from "lucide-react";
import { Link } from "wouter";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function SellerAnalytics() {
  const { user, isAuthenticated } = useAuth();
  const [period, setPeriod] = useState<'day' | 'week' | 'month' | 'all'>('month');

  const { data: analytics, isLoading } = trpc.seller.getAnalytics.useQuery({ period });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardContent className="p-6">
            <p>Você precisa estar logado para acessar esta página.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600" />
        <p className="ml-4 text-gray-600">Carregando analytics...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <h1 className="text-2xl font-bold text-green-700 cursor-pointer">Professores Marketplace</h1>
            </Link>
            <nav className="flex gap-4">
              <Link href="/vendedor/dashboard">
                <Button variant="ghost">Dashboard</Button>
              </Link>
              <Link href="/configurar-conta">
                <Button variant="outline">Minha Conta</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Analytics de Vendas</h1>
            <p className="text-gray-600">
              Acompanhe o desempenho dos seus produtos
            </p>
          </div>
          
          <Select value={period} onValueChange={(v) => setPeriod(v as any)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Período" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Últimas 24 horas</SelectItem>
              <SelectItem value="week">Última semana</SelectItem>
              <SelectItem value="month">Último mês</SelectItem>
              <SelectItem value="all">Todo período</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {analytics && (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total de Vendas</p>
                      <p className="text-3xl font-bold">{analytics.totals.totalSales}</p>
                    </div>
                    <ShoppingCart className="w-10 h-10 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Receita Total</p>
                      <p className="text-3xl font-bold text-green-600">
                        R$ {((analytics.totals.totalRevenue || 0) / 100).toFixed(2)}
                      </p>
                    </div>
                    <DollarSign className="w-10 h-10 text-green-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sales Over Time Chart */}
            {analytics.salesOverTime && analytics.salesOverTime.length > 0 && (
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>Vendas ao Longo do Tempo (Últimos 30 dias)</CardTitle>
                  <CardDescription>Acompanhe o crescimento das suas vendas</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={analytics.salesOverTime}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip 
                        formatter={(value: any, name: string) => {
                          if (name === 'revenue') {
                            return [`R$ ${(value / 100).toFixed(2)}`, 'Receita'];
                          }
                          return [value, 'Vendas'];
                        }}
                      />
                      <Legend />
                      <Line yAxisId="left" type="monotone" dataKey="count" stroke="#3b82f6" name="Vendas" strokeWidth={2} />
                      <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#10b981" name="Receita (R$)" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            )}

            {/* Top Products */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Produtos Mais Vendidos</CardTitle>
                <CardDescription>Ranking dos seus produtos por vendas</CardDescription>
              </CardHeader>
              <CardContent>
                {analytics.byProduct && analytics.byProduct.length > 0 ? (
                  <div className="space-y-4">
                    {analytics.byProduct.map((product, index) => (
                      <div key={product.productId} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-bold">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{product.productTitle}</h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                            <span className="flex items-center gap-1">
                              <ShoppingCart className="w-4 h-4" />
                              {product.salesCount} vendas
                            </span>
                            <span className="flex items-center gap-1 text-green-600 font-medium">
                              <DollarSign className="w-4 h-4" />
                              R$ {(product.revenue / 100).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-gray-500 py-8">
                    Nenhuma venda registrada neste período
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Conversion Rates */}
            <Card>
              <CardHeader>
                <CardTitle>Taxa de Conversão por Produto</CardTitle>
                <CardDescription>Visualizações vs Vendas</CardDescription>
              </CardHeader>
              <CardContent>
                {analytics.conversionData && analytics.conversionData.length > 0 ? (
                  <div className="space-y-4">
                    {analytics.conversionData.map((product) => (
                      <div key={product.productId} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold">{product.productTitle}</h3>
                          <span className="text-lg font-bold text-blue-600">
                            {product.conversionRate}%
                          </span>
                        </div>
                        <div className="flex items-center gap-6 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {product.viewCount} visualizações
                          </span>
                          <span className="flex items-center gap-1">
                            <ShoppingCart className="w-4 h-4" />
                            {product.salesCount} vendas
                          </span>
                        </div>
                        <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all"
                            style={{ width: `${Math.min(product.conversionRate, 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-gray-500 py-8">
                    Nenhum dado de conversão disponível
                  </p>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
