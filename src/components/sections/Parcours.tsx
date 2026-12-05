import Link from "next/link";
import { Target, TrendingUp } from "lucide-react";

export function Parcours() {
  const parcours = [
    {
      icon: Target,
      title: "Maths Confiance",
      subtitle: "Consolider les bases",
      description: "Retrouver confiance, dépasser les blocages, reprendre les méthodes fondamentales et progresser avec des exercices gradués.",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: TrendingUp,
      title: "Maths Excellence",
      subtitle: "Approfondir & raisonner",
      description: "Aller plus loin, relever des défis mathématiques, perfectionner la rédaction et développer des stratégies de résolution.",
      color: "from-brand-gold to-amber-500",
    },
  ];

  return (
    <section className="py-20 bg-brand-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Deux parcours, une même exigence</h2>
          <p className="section-subtitle">
            Un accompagnement adapté à chaque élève, quel que soit son niveau
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {parcours.map((parcours) => (
            <div
              key={parcours.title}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              <div className={`h-2 bg-gradient-to-r ${parcours.color}`} />
              <div className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${parcours.color} flex items-center justify-center`}>
                    <parcours.icon className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-brand-ink">{parcours.title}</h3>
                    <p className="text-brand-gray">{parcours.subtitle}</p>
                  </div>
                </div>
                <p className="text-lg text-brand-ink mb-6 leading-relaxed">
                  {parcours.description}
                </p>
                <Link
                  href="/accompagnements"
                  className="text-brand-blue font-semibold hover:text-brand-blue-light transition-colors inline-flex items-center"
                >
                  En savoir plus →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}