import { Check } from "lucide-react";

export function Formule() {
  const features = [
    "8 heures d'accompagnement",
    "4 à 6 élèves par enseignant",
    "Créneau hebdomadaire fixe",
    "Bilan individuel après 4 séances",
    "Même tarif dans les deux parcours",
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-brand-petrole rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-12 md:p-16 text-white">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
                  Une formule simple et transparente
                </h2>
                <div className="flex items-baseline justify-center space-x-2">
                  <span className="text-6xl md:text-7xl font-bold text-brand-orange">160€</span>
                  <span className="text-2xl">le cycle de 4 séances</span>
                </div>
                <p className="text-xl mt-4 text-white/80">TTC</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-brand-orange font-display">Une séance de 2 heures</h3>
                  <div className="space-y-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                      <div className="flex items-center space-x-4 mb-2">
                        <div className="text-3xl font-bold text-brand-orange">55 min</div>
                        <div className="text-xl font-semibold">Travaux dirigés</div>
                      </div>
                      <p className="text-white/80">
                        Un professeur prépare les notions, les exercices et les méthodes selon les objectifs du groupe.
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                      <div className="flex items-center space-x-4 mb-2">
                        <div className="text-3xl font-bold text-brand-orange">55 min</div>
                        <div className="text-xl font-semibold">Atelier personnalisé</div>
                      </div>
                      <p className="text-white/80">
                        Devoirs, préparation d'un contrôle, consolidation ou problèmes d'approfondissement.
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-white/70 mt-4">
                    Une pause de 10 minutes sépare les deux temps.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-6 text-brand-orange font-display">Ce qui est inclus</h3>
                  <ul className="space-y-4">
                    {features.map((feature) => (
                      <li key={feature} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-6 h-6 bg-brand-vert rounded-full flex items-center justify-center mt-0.5">
                          <Check className="text-white" size={16} />
                        </div>
                        <span className="text-lg">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="text-center">
                <p className="text-white/80 mb-6">
                  Groupe ouvert dès 4 inscriptions compatibles
                </p>
                <a href="/preinscription" className="btn-primary inline-flex items-center">
                  Trouver un groupe
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}