import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { ShoppingBag, Store, Users } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function AccountSetup() {
  const { user, loading } = useAuth();
  const [, setLocation] = useLocation();
  const utils = trpc.useUtils();
  
  const updateAccountType = trpc.user.updateAccountType.useMutation({
    onSuccess: () => {
      toast.success("Tipo de conta atualizado com sucesso!");
      utils.auth.me.invalidate();
      setLocation("/");
    },
    onError: () => {
      toast.error("Erro ao atualizar tipo de conta");
    },
  });

  useEffect(() => {
    if (!loading && user?.accountType) {
      setLocation("/");
    }
  }, [user, loading, setLocation]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        <p className="ml-4 text-gray-600">Carregando...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bem-vindo ao Professores Marketplace!</h1>
          <p className="text-gray-600">Escolha como você deseja usar a plataforma</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-500"
                onClick={() => updateAccountType.mutate({ accountType: "buyer" })}>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle>Comprador</CardTitle>
              <CardDescription>Quero comprar recursos educacionais</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-gray-600">
              <ul className="space-y-2">
                <li>✓ Acesso a milhares de recursos</li>
                <li>✓ Download instantâneo</li>
                <li>✓ Avalie produtos</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-500"
                onClick={() => updateAccountType.mutate({ accountType: "seller" })}>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <Store className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle>Vendedor</CardTitle>
              <CardDescription>Quero vender meus recursos</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-gray-600">
              <ul className="space-y-2">
                <li>✓ Venda seus materiais</li>
                <li>✓ Defina seus preços</li>
                <li>✓ Acompanhe suas vendas</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-purple-500"
                onClick={() => updateAccountType.mutate({ accountType: "both" })}>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <CardTitle>Ambos</CardTitle>
              <CardDescription>Quero comprar e vender</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-gray-600">
              <ul className="space-y-2">
                <li>✓ Todos os benefícios</li>
                <li>✓ Compre recursos</li>
                <li>✓ Venda seus materiais</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-6">
          <Button variant="link" onClick={() => setLocation("/")}>
            Decidir depois
          </Button>
        </div>
      </div>
    </div>
  );
}
