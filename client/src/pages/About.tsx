import { Link } from "wouter";
import { Target, Users, BookOpen, TrendingUp, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const stats = [
    { label: "Recursos Disponíveis", value: "1000+", icon: BookOpen },
    { label: "Professores Autores", value: "500+", icon: Users },
    { label: "Downloads", value: "10K+", icon: TrendingUp },
    { label: "Satisfação", value: "98%", icon: Award },
  ];

  const features = [
    {
      title: "Recursos Educacionais",
      description: "Milhares de materiais didáticos para todos os níveis de ensino",
      icon: BookOpen,
    },
    {
      title: "Qualidade Garantida",
      description: "Conteúdo criado e validado por professores experientes",
      icon: Award,
    },
    {
      title: "Inovação Constante",
      description: "Sempre atualizando com as melhores práticas educacionais",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">M</span>
                </div>
                <span className="text-xl font-bold text-gray-900">Mestre a Mestre</span>
              </div>
            </Link>
            <Link href="/">
              <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
                Voltar para Home
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Sobre Nós
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Mestre a Mestre é o lugar ideal para absolutamente qualquer necessidade educacional.
          </p>
          <div className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-medium">
            Onde os professores compartilham suas soluções mais inovadoras
          </div>
        </div>
      </section>

      {/* Mission and Community Cards */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-l-4 border-l-blue-500 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-8 h-8 text-blue-600" />
                  <h2 className="text-2xl font-bold text-gray-900">Nossa Missão</h2>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Empoderar professores a alcançarem seu máximo potencial, transformando a educação com paixão e excelência.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-500 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-8 h-8 text-green-600" />
                  <h2 className="text-2xl font-bold text-gray-900">Nossa Comunidade</h2>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Impulsionado por uma comunidade de educadores experientes que compartilham conhecimento e inovação.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Nosso objetivo é ser o maior mercado de recursos para Educação Infantil e Ensino Fundamental e Médio do Brasil, impulsionado por uma comunidade de educadores experientes. No Mestre a Mestre, educadores encontram ideias inovadoras e inspiradoras para atender a todos os momentos de aprendizado.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Desde professores iniciantes em seu primeiro ano de profissão até veteranos com 20 anos de experiência, o Mestre a Mestre oferece tudo o que os educadores precisam para trazer mais criatividade às suas aulas, engajar melhor os alunos e aprimorar suas habilidades de ensino.
            </p>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 my-8 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Impulsionado por uma comunidade de educadores experientes
              </h3>
              <p className="text-gray-700 leading-relaxed">
                No Mestre a Mestre, acreditamos que as melhores ideias para ensinar e aprender vêm de pessoas com experiência em sala de aula. Junto com nossa comunidade de talentosos autores-professores, o Mestre a Mestre torna possível que educadores compartilhem suas técnicas e ideias criativas uns com os outros.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center hover:shadow-xl transition-shadow">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center text-white">
                  <Icon className="w-10 h-10 mx-auto mb-3 opacity-90" />
                  <div className="text-4xl font-bold mb-2">{stat.value}</div>
                  <div className="text-blue-100 text-sm">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Faça Parte da Nossa Comunidade
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Junte-se a centenas de professores que já estão transformando a educação brasileira
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/buscar">
              <button className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Explorar Recursos
              </button>
            </Link>
            <Link href="/configurar-conta">
              <button className="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors">
                Começar a Vender
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <p className="text-gray-400">
            © 2025 Mestre a Mestre. Marketplace de recursos educacionais criado por professores para professores.
          </p>
        </div>
      </footer>
    </div>
  );
}
