import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Star, MessageSquare, AlertCircle, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { toast } from "sonner";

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

export default function SellerReviews() {
  const { user, isAuthenticated } = useAuth();
  const [respondingTo, setRespondingTo] = useState<number | null>(null);
  const [responseText, setResponseText] = useState("");

  const { data: reviews, isLoading } = trpc.reviews.getSellerReviews.useQuery();
  const { data: stats } = trpc.reviews.getSellerStats.useQuery();

  const utils = trpc.useUtils();
  const addResponse = trpc.reviews.addSellerResponse.useMutation({
    onSuccess: () => {
      toast.success("Resposta enviada com sucesso!");
      setRespondingTo(null);
      setResponseText("");
      utils.reviews.getSellerReviews.invalidate();
      utils.reviews.getSellerStats.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmitResponse = (reviewId: number) => {
    if (!responseText.trim()) {
      toast.error("Por favor, escreva uma resposta");
      return;
    }
    addResponse.mutate({
      reviewId,
      response: responseText.trim(),
    });
  };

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
        <p className="ml-4 text-gray-600">Carregando avaliações...</p>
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Avaliações Recebidas</h1>
          <p className="text-gray-600">
            Gerencie e responda às avaliações dos seus produtos
          </p>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total de Avaliações</p>
                    <p className="text-3xl font-bold">{stats.totalReviews}</p>
                  </div>
                  <MessageSquare className="w-10 h-10 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Média de Avaliação</p>
                    <div className="flex items-center gap-2">
                      <p className="text-3xl font-bold">{stats.averageRating.toFixed(1)}</p>
                      <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    </div>
                  </div>
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Sem Resposta</p>
                    <p className="text-3xl font-bold">{stats.unansweredReviews}</p>
                  </div>
                  <AlertCircle className="w-10 h-10 text-orange-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Reviews List */}
        {!reviews || reviews.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-gray-500">
              Você ainda não recebeu nenhuma avaliação.
              <br />
              Continue vendendo para receber feedback dos compradores!
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {reviews.map((item) => (
              <Card key={item.review.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">
                        <Link href={`/produto/${item.product.id}`}>
                          <span className="hover:text-green-600 cursor-pointer">
                            {item.product.title}
                          </span>
                        </Link>
                      </CardTitle>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <StarRating rating={item.review.rating} />
                        <span>
                          {format(new Date(item.review.createdAt), "d 'de' MMMM 'de' yyyy", {
                            locale: ptBR,
                          })}
                        </span>
                        {item.buyer && <span>por {item.buyer.name}</span>}
                      </div>
                    </div>
                    {!item.review.sellerResponse && (
                      <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                        Aguardando Resposta
                      </Badge>
                    )}
                    {item.review.sellerResponse && (
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        Respondida
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Buyer Comment */}
                  {item.review.comment && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm font-medium text-gray-700 mb-1">Comentário do Comprador:</p>
                      <p className="text-gray-800">{item.review.comment}</p>
                    </div>
                  )}

                  {/* Seller Response */}
                  {item.review.sellerResponse ? (
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <p className="text-sm font-medium text-green-700 mb-1">Sua Resposta:</p>
                      <p className="text-gray-800">{item.review.sellerResponse}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        Respondido em{" "}
                        {item.review.sellerRespondedAt &&
                          format(new Date(item.review.sellerRespondedAt), "d 'de' MMMM 'de' yyyy", {
                            locale: ptBR,
                          })}
                      </p>
                    </div>
                  ) : (
                    <>
                      {respondingTo === item.review.id ? (
                        <div className="space-y-3">
                          <Textarea
                            value={responseText}
                            onChange={(e) => setResponseText(e.target.value)}
                            placeholder="Escreva sua resposta ao comprador..."
                            rows={4}
                            maxLength={1000}
                          />
                          <p className="text-xs text-gray-500">{responseText.length}/1000 caracteres</p>
                          <div className="flex gap-2">
                            <Button
                              onClick={() => handleSubmitResponse(item.review.id)}
                              disabled={addResponse.isPending}
                            >
                              {addResponse.isPending ? "Enviando..." : "Enviar Resposta"}
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => {
                                setRespondingTo(null);
                                setResponseText("");
                              }}
                            >
                              Cancelar
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <Button
                          variant="outline"
                          onClick={() => setRespondingTo(item.review.id)}
                          className="w-full"
                        >
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Responder Avaliação
                        </Button>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
