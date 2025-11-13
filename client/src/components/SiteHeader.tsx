import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Bell, Heart, ShoppingCart, Store, User } from "lucide-react";
import { Link } from "wouter";

export default function SiteHeader() {
  const { user, isAuthenticated } = useAuth();
  
  const { data: cartCount } = trpc.cart.getCount.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const { data: notificationCount } = trpc.notifications.unreadCount.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const { data: favoritesCount } = trpc.favorites.count.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const { data: categories } = trpc.categories.list.useQuery();

  return (
    <>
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
                  {user.accountType === "seller" || user.accountType === "both" ? (
                    <Link href="/vendedor/dashboard">
                      <Button variant="outline" size="sm">
                        <Store className="w-4 h-4 mr-2" />
                        Minha Loja
                      </Button>
                    </Link>
                  ) : (
                    <Link href="/comprador/dashboard">
                      <Button variant="outline" size="sm">
                        <User className="w-4 h-4 mr-2" />
                        Minhas Compras
                      </Button>
                    </Link>
                  )}
                  
                  {!user.accountType && (
                    <Link href="/configurar-conta">
                      <Button size="sm">Configurar Conta</Button>
                    </Link>
                  )}
                  
                  <Link href="/perfil">
                    <Button variant="ghost" size="sm" className="text-sm text-gray-600 hover:text-gray-900">
                      Olá, {user.name || "Professor(a)"}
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

      {/* Categories Bar */}
      {categories && categories.length > 0 && (
        <section className="py-3 bg-white border-b sticky top-[73px] z-40 shadow-sm">
          <div className="container mx-auto px-4">
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {categories.slice(0, 10).map((category) => (
                <Button
                  key={category.id}
                  variant="outline"
                  size="sm"
                  className="whitespace-nowrap"
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
