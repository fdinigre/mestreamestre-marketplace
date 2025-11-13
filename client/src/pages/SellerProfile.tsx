import { useAuth } from "@/_core/hooks/useAuth";
import SiteHeader from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { BookOpen, Heart, MapPin, Star, User, Users } from "lucide-react";
import { Link, useParams } from "wouter";
import { toast } from "sonner";

export default function SellerProfile() {
  const { slug } = useParams();
  const { isAuthenticated } = useAuth();
  
  const { data: seller, isLoading: sellerLoading } = trpc.user.getBySlug.useQuery(
    { slug: slug || "" },
    { enabled: !!slug }
  );
  
  const { data: products, isLoading: productsLoading } = trpc.products.getBySeller.useQuery(
    { sellerId: seller?.id || 0 },
    { enabled: !!seller?.id }
  );

  if (sellerLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <SiteHeader />
        <div className="container mx-auto py-12 text-center">
          <p className="text-gray-600">Carregando perfil...</p>
        </div>
      </div>
    );
  }

  if (!seller) {
    return (
      <div className="min-h-screen bg-gray-50">
        <SiteHeader />
        <div className="container mx-auto py-12 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Vendedor não encontrado</h1>
          <Link href="/">
            <Button>Voltar para Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const totalProducts = products?.length || 0;
  const avgRating = products && products.length > 0
    ? products.reduce((sum, p) => sum + (Number(p.averageRating) || 0), 0) / products.length
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader />
      
      <div className="container mx-auto py-8">
        {/* Seller Header Card */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Avatar and Title Row */}
              <div className="flex items-center gap-6">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  {seller.profileImageUrl ? (
                    <img
                      src={seller.profileImageUrl}
                      alt={seller.name || "Vendedor"}
                      className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-teal-500 flex items-center justify-center border-4 border-white shadow-lg">
                      <User className="w-16 h-16 text-white" />
                    </div>
                  )}
                </div>
                
                {/* Title */}
                <h1 className="text-3xl font-bold text-gray-900">
                  {seller.storeName || seller.name}
                </h1>
              </div>

              {/* Seller Info */}
              <div className="flex-1">
                
                {seller.bio && (
                  <p className="text-gray-600 mb-4">{seller.bio}</p>
                )}

                {/* Stats */}
                <div className="flex flex-wrap gap-6 mb-4">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-gray-500" />
                    <span className="text-sm text-gray-700">
                      <strong>{seller.followerCount || 0}</strong> Seguidores
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-gray-500" />
                    <span className="text-sm text-gray-700">
                      <strong>{totalProducts}</strong> Produtos
                    </span>
                  </div>
                  {avgRating > 0 && (
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm text-gray-700">
                        <strong>{avgRating.toFixed(1)}</strong> Avaliação Média
                      </span>
                    </div>
                  )}
                </div>

                {/* Specialties */}
                {seller.specialties && (
                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">Especialidades:</h3>
                    <div className="flex flex-wrap gap-2">
                      {seller.specialties.split(',').map((specialty: string, index: number) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
                        >
                          {specialty.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Follow Button */}
                <Button variant="default" size="lg" className="mt-4">
                  <Star className="w-4 h-4 mr-2" />
                  Seguir
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products Section */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Produtos de {seller.storeName || seller.name}
          </h2>
        </div>

        {productsLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Carregando produtos...</p>
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product: any) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow relative">
                {/* Favorite Heart Icon */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (!isAuthenticated) {
                      toast.error("Faça login para favoritar produtos");
                    } else {
                      toast.info("Funcionalidade de favoritos em desenvolvimento");
                    }
                  }}
                  className="absolute top-3 right-3 z-10 p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors"
                >
                  <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors" />
                </button>
                
                <Link href={`/produto/${product.id}`}>
                  {/* Product Image */}
                  {product.coverImageUrl ? (
                    <div className="h-48 overflow-hidden rounded-t-lg">
                      <img
                        src={product.coverImageUrl}
                        alt={product.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-t-lg flex items-center justify-center">
                      <BookOpen className="w-12 h-12 text-blue-600" />
                    </div>
                  )}
                  
                  <CardHeader className="flex-1">
                    <CardTitle className="text-lg line-clamp-2">{product.title}</CardTitle>
                    <p className="text-sm text-gray-600 line-clamp-2 mt-2">
                      {product.description}
                    </p>
                    
                    {/* Star Rating */}
                    <div className="flex items-center gap-1 mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= Math.round(Number(product.averageRating) || 0)
                              ? "fill-yellow-400 text-yellow-400"
                              : "fill-gray-200 text-gray-200"
                          }`}
                        />
                      ))}
                      <span className="text-xs text-gray-600 ml-1">
                        {product.averageRating ? Number(product.averageRating).toFixed(1) : "0.0"}
                        <span className="text-gray-400 ml-1">({Number(product.reviewCount) || 0})</span>
                      </span>
                    </div>
                  </CardHeader>
                  
                  <CardFooter className="flex items-center justify-between pt-0">
                    <span className="text-2xl font-bold text-blue-600">
                      {product.price === 0 ? (
                        <span className="text-green-600">Grátis</span>
                      ) : (
                        `R$ ${(product.price / 100).toFixed(2)}`
                      )}
                    </span>
                    <div className="text-xs text-gray-500">
                      {product.salesCount || 0} vendas
                    </div>
                  </CardFooter>
                </Link>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">Este vendedor ainda não possui produtos publicados.</p>
          </div>
        )}
      </div>
    </div>
  );
}
