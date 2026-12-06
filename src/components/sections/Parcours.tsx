import Link from "next/link";
import { Target, TrendingUp } from "lucide-react";

export function Parcours() {
  const parcours = [
    {
      icon: Target,
      title: "Maths Confiance",
      subtitle: "Consolider les bases",
      description: "Retrouver confiance, dépasser les blocages, reprendre les méthodes fondamentales et progresser avec des exercices gradués.",
    },
    {
      icon: TrendingUp,
      title: "Maths Excellence",
      subtitle: "Approfondir & raisonner",
      description: "Aller plus loin, relever des défis mathématiques, perfectionner la rédaction et développer des stratégies de résolution.",
    },
  ];

  return (
    <section className="py-20 bg-brand-petrole-pale">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Deux parcours, une même exigence</h2>
          <p className="section-subtitle">
            Un accompagnement adapté à chaque élève, quel que soit son niveau
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {parcours.map((p) => (
            <div
              key={p.title}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="h-2 bg-brand-orange" />
              <div className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-brand-petrole flex items-center justify-center">
                    <p.icon className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-brand-petrole font-display">{p.title}</h3>
                    <p className="text-brand-anthracite/70">{p.subtitle}</p>
                  </div>
                </div>
                <p className="text-lg text-brand-anthracite mb-6 leading-relaxed">
                  {p.description}
                </p>
                <Link
                  href="/accompagnements"
                  className="text-brand-petrole font-semibold hover:text-brand-orange transition-colors inline-flex items-center"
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