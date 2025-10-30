import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { BookOpen, MapPin, ShoppingBag, Star, Store, User } from "lucide-react";
import { Link, useParams } from "wouter";

export default function Storefront() {
  const { slug } = useParams();
  const { user, isAuthenticated } = useAuth();
  
  const { data: storefrontData, isLoading, error } = trpc.storefront.getBySlug.useQuery(
    { slug: slug || "" },
    { enabled: !!slug }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        <p className="ml-4 text-gray-600">Carregando loja...</p>
      </div>
    );
  }

  if (error || !storefrontData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Store className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold mb-4">Loja não encontrada</h2>
          <p className="text-gray-600 mb-6">
            A loja que você está procurando não existe ou foi removida.
          </p>
          <Link href="/">
            <Button>Voltar para a página inicial</Button>
          </Link>
        </div>
      </div>
    );
  }

  const { seller, products, stats } = storefrontData;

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
            
            <nav className="flex items-center gap-4">
              {isAuthenticated && user ? (
                <span className="text-sm text-gray-600">Olá, {user.name || "Professor(a)"}</span>
              ) : (
                <a href={getLoginUrl()}>
                  <Button size="sm">Entrar</Button>
                </a>
              )}
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Seller Profile Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              {/* Profile Image */}
              <div className="flex-shrink-0">
                {seller.profileImageUrl ? (
                  <img
                    src={seller.profileImageUrl}
                    alt={seller.storeName || seller.name || "Vendedor"}
                    className="w-32 h-32 rounded-full object-cover border-4 border-blue-100"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                    <User className="w-16 h-16 text-white" />
                  </div>
                )}
              </div>

              {/* Profile Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">
                      {seller.storeName || seller.name || "Loja do Professor"}
                    </h1>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      {stats.averageRating > 0 && (
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span className="font-medium">{stats.averageRating.toFixed(1)}</span>
                          <span>({stats.totalReviews} {stats.totalReviews === 1 ? 'avaliação' : 'avaliações'})</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <ShoppingBag className="w-4 h-4" />
                        <span>{stats.totalSales} vendas</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="w-4 h-4" />
                        <span>{stats.totalProducts} {stats.totalProducts === 1 ? 'produto' : 'produtos'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bio */}
                {seller.bio && (
                  <div className="mb-4">
                    <h3 className="font-semibold text-lg mb-2">Sobre</h3>
                    <p className="text-gray-700 whitespace-pre-wrap">{seller.bio}</p>
                  </div>
                )}

                {/* Specialties */}
                {seller.specialties && (
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Especialidades</h3>
                    <div className="flex flex-wrap gap-2">
                      {JSON.parse(seller.specialties).map((specialty: string, index: number) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products Section */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-4">Produtos Disponíveis</h2>
        </div>

        {products.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Link key={product.id} href={`/produto/${product.id}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardContent className="p-0">
                    {product.coverImageUrl ? (
                      <img
                        src={product.coverImageUrl}
                        alt={product.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                    ) : (
                      <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-t-lg flex items-center justify-center">
                        <BookOpen className="w-16 h-16 text-blue-600" />
                      </div>
                    )}
                    
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.title}</h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-green-600">
                          R$ {(product.price / 100).toFixed(2)}
                        </span>
                        <div className="text-sm text-gray-500">
                          {product.salesCount} vendas
                        </div>
                      </div>

                      {product.gradeLevel && (
                        <div className="mt-3 pt-3 border-t">
                          <span className="text-xs text-gray-600">
                            {product.gradeLevel} • {product.subject}
                          </span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <BookOpen className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600">
                Este vendedor ainda não tem produtos publicados.
              </p>
            </CardContent>
          </Card>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2025 {APP_TITLE}. Marketplace de recursos educacionais criado por professores para professores.
          </p>
        </div>
      </footer>
    </div>
  );
}
