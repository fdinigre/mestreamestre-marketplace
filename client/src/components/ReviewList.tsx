import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, User } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface ReviewListProps {
  productId: number;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            star <= rating
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

export default function ReviewList({ productId }: ReviewListProps) {
  const { data: reviews, isLoading } = trpc.reviews.getByProduct.useQuery({
    productId,
  });

  const { data: stats } = trpc.reviews.getStats.useQuery({ productId });

  if (isLoading) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-gray-500">
          Carregando avaliações...
        </CardContent>
      </Card>
    );
  }

  if (!reviews || reviews.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-gray-500">
          Ainda não há avaliações para este recurso.
          <br />
          Seja o primeiro a avaliar!
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Stats Summary */}
      {stats && stats.totalReviews > 0 && (
        <Card>
          <CardContent className="py-4">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600">
                  {stats.averageRating.toFixed(1)}
                </div>
                <StarRating rating={Math.round(stats.averageRating)} />
                <div className="text-sm text-gray-600 mt-1">
                  {stats.totalReviews} {stats.totalReviews === 1 ? "avaliação" : "avaliações"}
                </div>
              </div>
              <div className="flex-1 border-l pl-4">
                <p className="text-sm text-gray-600">
                  Média de {stats.averageRating.toFixed(1)} estrelas baseada em{" "}
                  {stats.totalReviews} {stats.totalReviews === 1 ? "avaliação" : "avaliações"} de professores
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Reviews List */}
      <Card>
        <CardHeader>
          <CardTitle>Avaliações dos Professores</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="border-b last:border-0 pb-6 last:pb-0">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="font-medium">Professor(a)</div>
                      <div className="text-sm text-gray-500">
                        {format(new Date(review.createdAt), "d 'de' MMMM 'de' yyyy", {
                          locale: ptBR,
                        })}
                      </div>
                    </div>
                    <StarRating rating={review.rating} />
                  </div>
                  {review.comment && (
                    <p className="text-gray-700 leading-relaxed">{review.comment}</p>
                  )}
                  
                  {/* Seller Response */}
                  {review.sellerResponse && (
                    <div className="mt-4 ml-8 bg-green-50 border-l-4 border-green-500 p-4 rounded">
                      <div className="flex items-start gap-2">
                        <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
                          V
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-green-800 mb-1">Resposta do Vendedor:</p>
                          <p className="text-gray-700">{review.sellerResponse}</p>
                          {review.sellerRespondedAt && (
                            <p className="text-xs text-gray-500 mt-2">
                              {format(new Date(review.sellerRespondedAt), "d 'de' MMMM 'de' yyyy", {
                                locale: ptBR,
                              })}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
