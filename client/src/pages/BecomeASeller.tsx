import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { 
  Store, 
  DollarSign, 
  Users, 
  TrendingUp, 
  CheckCircle, 
  BookOpen,
  Upload,
  CreditCard,
  BarChart,
  ArrowRight,
  Heart,
  Bell,
  ShoppingCart
} from "lucide-react";
import { Link, useLocation } from "wouter";

export default function BecomeASeller() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const { data: cartCount } = trpc.cart.getCount.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const { data: notificationCount } = trpc.notifications.unreadCount.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const { data: favoritesCount } = trpc.favorites.count.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const handleStartSelling = () => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
    } else if (user?.accountType === "buyer") {
      setLocation("/configurar-conta");
    } else {
      setLocation("/vendedor/dashboard");
    }
  };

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
                  <Link href="/perfil">
                    <Button variant="ghost" size="sm">
                      Olá, {user.name?.split(' ')[0] || 'Usuário'}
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

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-teal-700 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-full p-4">
              <Store className="w-16 h-16" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6">Comece a Vender no Mestre a Mestre</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Transforme seu conhecimento e criatividade em renda. Venda seus recursos educacionais 
            para milhares de professores em todo o Brasil.
          </p>
          <Button 
            size="lg" 
            onClick={handleStartSelling}
            className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-8 py-6 text-lg shadow-xl font-bold"
          >
            {isAuthenticated ? (
              user?.accountType === "buyer" ? "Ativar Conta de Vendedor" : "Ir para Minha Loja"
            ) : (
              "Criar Conta e Começar a Vender"
            )}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Por Que Vender no Mestre a Mestre?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-lg">Ganhe Dinheiro</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Receba até 85% do valor de cada venda. Comissão transparente e justa.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-teal-600" />
                </div>
                <CardTitle className="text-lg">Alcance Nacional</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Venda para professores de todo o Brasil em uma plataforma confiável.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Upload className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-lg">Fácil de Usar</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Upload simples, gerenciamento intuitivo e suporte dedicado.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-purple-600" />
                </div>
                <CardTitle className="text-lg">Cresça Seu Negócio</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Ferramentas de análise e relatórios para otimizar suas vendas.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Como Funciona
          </h2>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex gap-6 items-start">
              <div className="bg-teal-600 text-white w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Crie Sua Conta</h3>
                <p className="text-gray-600">
                  Cadastre-se gratuitamente e ative sua conta de vendedor. É rápido e sem custos iniciais.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="bg-teal-600 text-white w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Faça Upload dos Seus Recursos</h3>
                <p className="text-gray-600">
                  Envie planos de aula, atividades, jogos educativos e outros materiais didáticos. 
                  Defina o preço e a descrição de cada produto.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="bg-teal-600 text-white w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Comece a Vender</h3>
                <p className="text-gray-600">
                  Seus produtos ficam disponíveis imediatamente. Professores podem encontrá-los, 
                  comprá-los e fazer download instantaneamente.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="bg-teal-600 text-white w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xl">
                4
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Receba Seus Pagamentos</h3>
                <p className="text-gray-600">
                  Acompanhe suas vendas em tempo real e receba seus pagamentos de forma segura e automática.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-900">
            Comissão Transparente
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Sem taxas de cadastro ou mensalidades. Você só paga quando vende.
          </p>
          <div className="max-w-2xl mx-auto">
            <Card className="border-2 border-teal-600">
              <CardHeader className="bg-teal-50">
                <CardTitle className="text-2xl text-center">Plano Vendedor</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="text-center mb-6">
                  <div className="text-5xl font-bold text-teal-600 mb-2">15%</div>
                  <p className="text-gray-600">de comissão por venda</p>
                  <p className="text-sm text-gray-500 mt-2">Você recebe 85% do valor de cada produto vendido</p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Upload ilimitado de produtos</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Painel de vendas e analytics</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Pagamentos automáticos</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Suporte dedicado</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Sem taxas de cadastro ou mensalidade</span>
                  </div>
                </div>
                <div className="mt-8">
                  <Button 
                    size="lg" 
                    onClick={handleStartSelling}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                  >
                    Começar Agora
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-teal-700 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Pronto para Compartilhar Seu Conhecimento?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Junte-se a centenas de educadores que já estão transformando vidas e gerando renda 
            com seus recursos educacionais.
          </p>
          <Button 
            size="lg" 
            onClick={handleStartSelling}
            className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-8 py-6 text-lg shadow-xl font-bold"
          >
            Criar Minha Conta de Vendedor
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2025 {APP_TITLE}. Marketplace de recursos educacionais criado por professores para professores.
          </p>
        </div>
      </footer>
    </div>
  );
}
