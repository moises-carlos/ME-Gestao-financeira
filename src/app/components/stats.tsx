const stats = [
  { value: "500+", label: "Clientes Ativos" },
  { value: "R$ 2B+", label: "Sob Gestão" },
  { value: "15+", label: "Anos de Experiência" },
  { value: "98%", label: "Satisfação" },
];

export function Stats() {
  return (
    <section className="py-16 px-6 bg-gradient-to-r from-primary to-accent">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl text-white mb-2">
                {stat.value}
              </div>
              <div className="text-white/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
