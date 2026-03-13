import { Target, Award, Lightbulb, Heart, CheckCircle } from "lucide-react";
import { ImageWithFallback } from "./Images/ImageWithFallback";
import cactusLogo from "../../imagens/CACTUS.jpeg";
import guardaChuvaLogo from "../../imagens/GUARDA-CHUVA.jpeg";
import fmlLogo from "../../imagens/LOGO-FML.jpeg";
import moramedLogo from "../../imagens/MORAMED.jpeg";

const values = [
  {
    icon: Target,
    title: "Foco em Resultados",
    description: "Comprometidos em entregar resultados tangíveis e mensuráveis para nossos clientes.",
  },
  {
    icon: Award,
    title: "Excelência",
    description: "Buscamos a excelência em cada projeto, superando expectativas constantemente.",
  },
  {
    icon: Lightbulb,
    title: "Inovação",
    description: "Utilizamos tecnologia de ponta e metodologias inovadoras em gestão financeira.",
  },
  {
    icon: Heart,
    title: "Transparência",
    description: "Comunicação clara e honesta em todas as etapas do nosso relacionamento.",
  },
];

const clients = [
  { name: "Cactus Grafica", logo: cactusLogo },
  { name: "Chuva de Cookies", logo: guardaChuvaLogo },
  { name: "⁠Cuidadores Amar", logo: fmlLogo },
  { name: "Moramed tecnologia hospitalar", logo: moramedLogo },
];

export function About() {
  return (
    <section id="sobre" className="py-20 px-6 bg-gradient-to-b from-primary to-secondary">
      <div className="max-w-7xl mx-auto">
        {/* Introdução */}
        <div className="text-center mb-16">
          <h2 className="text-4xl text-white mb-4">Sobre Nós</h2>
          <p className="text-white/80 max-w-3xl mx-auto text-lg">
            Somos uma empresa líder em gerenciamento financeiro, dedicada a transformar
            a maneira como empresas e indivíduos gerenciam seus recursos.
          </p>
        </div>

        {/* Nossa História */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="order-2 lg:order-1">
            <h3 className="text-white text-3xl mb-6">Nossa História</h3>
            <p className="text-white mb-4 leading-relaxed">
              A M&E gestão financeira nasce com o
              propósito de trazer clareza, organização e segurança
              financeira para empresas que desejam crescer de
              forma estruturada.
            </p>
            <p className="text-white mb-4 leading-relaxed">
              Nosso objetivo é transformar o financeiro em um
              pilar estratégico do negócio, oferecendo controle,
              previsibilidade e suporte para decisões mais
              inteligentes, reduzindo riscos e evitando prejuízos.
            </p>
            <p className="text-white leading-relaxed">
              Mais do que cuidar de números, a M&E cuida da
              saúde financeira da empresa, para que o empresário
              tenha tranquilidade, visão de futuro e resultados
              consistentes.
            </p>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1758518726741-6451f7f71348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBmaW5hbmNlJTIwdGVhbXxlbnwxfHx8fDE3NzI0NzM3MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Nossa equipe"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Nossos Valores */}
        <div className="mb-20">
          <h3 className="text-white text-3xl text-center mb-12">Nossos Valores</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-secondary p-6 rounded-xl border border-border shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h4 className="text-white mb-2">{value.title}</h4>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reconhecimento e Excelência - Showcase de Clientes */}
        <div className="bg-secondary/50 rounded-3xl p-12 shadow-inner border border-white/10">
          <div className="text-center mb-12">
            <h3 className="text-white text-3xl mb-6">
              Reconhecimento e Excelência
            </h3>
            <p className="text-white/80 max-w-2xl mx-auto leading-relaxed">
              Temos o orgulho de trabalhar com empresas que confiam em nossa gestão para
              impulsionar seu crescimento e sustentabilidade financeira.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center">
            {clients.map((client, index) => (
              <div 
                key={index} 
                className="flex flex-col items-center justify-center space-y-4 group"
              >
                <div className="relative w-full aspect-square max-w-[160px] bg-white rounded-2xl p-6 shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <ImageWithFallback
                    src={client.logo}
                    alt={`Logo ${client.name}`}
                    className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <span className="text-white/60 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {client.name}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-block p-8 bg-gradient-to-r from-primary/40 to-accent/40 rounded-2xl border border-white/5 backdrop-blur-sm">
              <p className="text-white text-xl italic max-w-3xl">
                "Nosso objetivo é ser mais do que consultores financeiros. Queremos
                ser parceiros estratégicos no crescimento de nossos clientes."
              </p>
              <p className="text-white/80 mt-4 font-semibold">— Equipe M&E Gestão Financeira</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
