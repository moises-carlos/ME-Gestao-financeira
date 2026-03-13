import { TrendingUp, PieChart, Shield, Users } from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Terceirização Financeira",
    description:
      "Gestão das rotinas financeiras da empresa, com controle de contas e fluxo de caixa para decisões mais estratégicas.",
  },
  {
    icon: PieChart,
    title: "Análise de Investimentos",
    description:
      "Avaliação detalhada de oportunidades de mercado com base em dados confiáveis e tendências atuais.",
  },
  {
    icon: Shield,
    title: "Administração de Imóveis",
    description:
      "Gestão financeira e administrativa de imóveis, com controle de receitas, despesas e contratos.",
  },
  {
    icon: Users,
    title: "Consultoria Financeira PJ e PF",
    description:
      "Consultoria financeira para pessoas físicas e empresas, com planejamento e organização das finanças.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="py-20 px-6 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-white mb-4">Nossos Serviços</h2>
          <p className="text-white/80 max-w-2xl mx-auto">
            Oferecemos soluções completas de gerenciamento financeiro para
            empresas e indivíduos que buscam crescimento sustentável.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-primary to-secondary p-6 rounded-xl border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-accent rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-accent-foreground" />
                </div>
                <h3 className="text-white mb-3">{service.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
