import { Target, TrendingUp, BookOpen, Users, Lightbulb } from "lucide-react";

export default function AccompagnementsPage() {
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

  const methodes = [
    { icon: BookOpen, title: "Comprendre & Maîtriser", desc: "Explications ciblées, méthodes et exercices progressifs." },
    { icon: Users, title: "Être Accompagné", desc: "Devoirs, questions, contrôles à préparer et difficultés ponctuelles." },
    { icon: Lightbulb, title: "Se Dépasser", desc: "Défis, démonstrations, problèmes complexes et prise d'initiative." },
  ];

  return (
    <div className="pt-10">
      {/* Header */}
      <section className="bg-brand-soft py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="section-title">Nos Accompagnements</h1>
          <p className="section-subtitle">
            Des cours collectifs en petits groupes, pour tous les niveaux, qui associent un vrai enseignement, un accompagnement adapté et un suivi individuel.
          </p>
        </div>
      </section>

      {/* Les 2 Parcours */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Deux parcours, une même exigence</h2>
          <p className="section-subtitle">Un accompagnement adapté à chaque élève</p>
          
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {parcours.map((p) => (
              <div key={p.title} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className={`h-2 bg-gradient-to-r ${p.color}`} />
                <div className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center`}>
                      <p.icon className="text-white" size={28} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-brand-ink">{p.title}</h3>
                      <p className="text-brand-gray">{p.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-lg text-brand-ink leading-relaxed">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Les Méthodes */}
      <section className="py-20 bg-brand-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Selon les besoins, plusieurs façons de travailler</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {methodes.map((m) => (
              <div key={m.title} className="bg-white p-8 rounded-2xl shadow-md text-center">
                <div className="w-16 h-16 mx-auto bg-brand-blue/10 rounded-full flex items-center justify-center mb-6">
                  <m.icon className="text-brand-blue" size={32} />
                </div>
                <h3 className="text-xl font-bold text-brand-ink mb-3">{m.title}</h3>
                <p className="text-brand-gray">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}