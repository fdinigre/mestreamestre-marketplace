import { useState } from "react";
import { Link } from "wouter";
import { ChevronDown, Mail } from "lucide-react";
import { APP_LOGO, APP_TITLE } from "@/const";

interface FAQItem {
  question: string;
  answer: string;
  color: string;
}

const faqData: FAQItem[] = [
  {
    question: "O que é o Professores Marketplace?",
    answer: "O Professores Marketplace é uma comunidade de educadores brasileiros que se unem para compartilhar seus trabalhos, insights e inspirações. Somos o primeiro mercado aberto onde professores compartilham, vendem e compram recursos educacionais originais alinhados à BNCC em diversos formatos digitais para download.",
    color: "border-yellow-400 bg-yellow-50"
  },
  {
    question: "Como faço para baixar ou comprar recursos?",
    answer: "É muito simples! Navegue pelos produtos, clique no recurso que deseja, visualize o preview gratuito (quando disponível) e clique em 'Adicionar ao Carrinho' ou 'Comprar Agora'. Produtos gratuitos podem ser baixados imediatamente após adicionar à sua biblioteca. Para produtos pagos, finalize o pagamento e acesse seus arquivos na seção 'Minhas Compras'.",
    color: "border-purple-400 bg-purple-50"
  },
  {
    question: "Posso vender meus próprios recursos educacionais?",
    answer: "Sim! Qualquer educador pode se cadastrar como vendedor e começar a compartilhar seus materiais. Basta criar uma conta, escolher 'Vendedor' ou 'Ambos' no tipo de conta, configurar sua loja personalizada e fazer upload dos seus recursos. Você define o preço e mantém a maior parte da receita.",
    color: "border-blue-400 bg-blue-50"
  },
  {
    question: "Quanto custa para se cadastrar no Professores Marketplace?",
    answer: "O cadastro é 100% gratuito! Não cobramos nenhuma taxa de inscrição ou mensalidade. Vendedores pagam apenas uma pequena comissão sobre cada venda realizada, que é configurada pelo administrador do marketplace. Compradores não pagam nenhuma taxa adicional além do preço do produto.",
    color: "border-pink-400 bg-pink-50"
  },
  {
    question: "Como encontrar recursos gratuitos?",
    answer: "Temos uma categoria exclusiva 'Recursos Gratuitos' onde professores compartilham materiais sem custo. Você também pode usar o filtro 'Faixa de Preço' na busca avançada e selecionar R$ 0 como máximo. Recursos gratuitos são marcados com o badge 'Grátis' em verde.",
    color: "border-teal-400 bg-teal-50"
  },
  {
    question: "Preciso ser professor para usar o Professores Marketplace?",
    answer: "Não necessariamente! Embora nossa plataforma seja focada em educadores, qualquer pessoa interessada em recursos educacionais pode se cadastrar e comprar materiais. Pais, tutores, coordenadores pedagógicos e estudantes de pedagogia são muito bem-vindos!",
    color: "border-orange-400 bg-orange-50"
  },
  {
    question: "Como funcionam as avaliações e reviews?",
    answer: "Apenas compradores que adquiriram um produto podem avaliá-lo. Você pode dar de 1 a 5 estrelas e deixar um comentário opcional. Vendedores podem responder às avaliações para agradecer ou esclarecer dúvidas. As avaliações ajudam outros professores a tomar decisões informadas.",
    color: "border-green-400 bg-green-50"
  },
  {
    question: "Posso criar bundles (pacotes) de produtos?",
    answer: "Sim! Vendedores podem agrupar 2 ou mais produtos em bundles com desconto. É uma ótima forma de oferecer valor aos compradores e aumentar suas vendas. Configure seus bundles no painel do vendedor e defina o percentual de desconto.",
    color: "border-indigo-400 bg-indigo-50"
  },
  {
    question: "Como funciona o sistema de favoritos e wishlist?",
    answer: "Clique no ícone de coração em qualquer produto para salvá-lo na sua lista de favoritos. Acesse sua wishlist clicando no ícone de coração no menu superior. De lá você pode adicionar produtos ao carrinho ou removê-los dos favoritos.",
    color: "border-red-400 bg-red-50"
  },
  {
    question: "Recebo notificações sobre minhas vendas e compras?",
    answer: "Sim! O sistema envia notificações automáticas para vendedores quando há uma nova venda ou avaliação, e para compradores quando a compra é confirmada ou quando um vendedor responde sua avaliação. Acesse todas as notificações clicando no sino no menu superior.",
    color: "border-cyan-400 bg-cyan-50"
  },
  {
    question: "Como personalizo minha loja de vendedor?",
    answer: "Acesse 'Configurações da Loja' no seu dashboard de vendedor. Lá você pode adicionar foto de perfil, escrever sua biografia, listar suas especialidades, configurar um slug personalizado para sua URL (ex: /loja/seu-nome) e muito mais. Sua loja pública mostrará todos os seus produtos e estatísticas.",
    color: "border-violet-400 bg-violet-50"
  },
  {
    question: "Quais formatos de arquivo posso vender?",
    answer: "Aceitamos diversos formatos digitais incluindo PDF, DOC, DOCX, PPT, PPTX e outros documentos educacionais. Você pode fazer upload do arquivo principal (que será entregue ao comprador) e um preview gratuito em PDF para os visitantes conhecerem seu trabalho.",
    color: "border-amber-400 bg-amber-50"
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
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
            
            <Link href="/">
              <button className="text-blue-600 hover:text-blue-800 font-medium">
                ← Voltar para Home
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Page Title */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Perguntas Frequentes
            </h1>
            <p className="text-lg text-gray-600">
              Encontre respostas para as dúvidas mais comuns sobre o {APP_TITLE}
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqData.map((item, index) => (
              <div
                key={index}
                className={`border-2 rounded-lg overflow-hidden transition-all ${item.color}`}
              >
                <button
                  onClick={() => toggleQuestion(index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:opacity-80 transition-opacity"
                >
                  <span className="font-semibold text-gray-900 pr-4">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-700 flex-shrink-0 transition-transform ${
                      openIndex === index ? "transform rotate-180" : ""
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-4 text-gray-700 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact Section */}
          <div className="mt-16 bg-gray-100 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Não encontrou sua resposta?
            </h2>
            <p className="text-gray-600 mb-6">
              Entre em contato com nossa equipe de suporte e teremos prazer em ajudá-lo.
            </p>
            <a
              href="mailto:suporte@professoresmarketplace.com.br"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Mail className="w-5 h-5" />
              suporte@professoresmarketplace.com.br
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2025 {APP_TITLE}. Marketplace de recursos educacionais criado por professores para professores.
          </p>
        </div>
      </footer>
    </div>
  );
}
