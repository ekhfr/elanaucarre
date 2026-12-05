export function Deroulement() {
  const etapes = [
    {
      numero: "01",
      titre: "Échange initial",
      description: "Nous recueillons la classe, les attentes, les points forts et les difficultés éventuelles de l'élève.",
    },
    {
      numero: "02",
      titre: "Créneau proposé",
      description: "Nous formons des groupes de niveau et d'objectifs compatibles, puis communiquons les quatre dates.",
    },
    {
      numero: "03",
      titre: "Quatre séances adaptées",
      description: "L'élève travaille avec un enseignant. Les ateliers tiennent compte du programme et de ses besoins de la semaine.",
    },
    {
      numero: "04",
      titre: "Bilan et suite du parcours",
      description: "Un bilan individuel présente les acquis et les points à approfondir. La famille décide librement de poursuivre.",
    },
  ];

  return (
    <section className="py-20 bg-brand-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Un accompagnement qui a du sens</h2>
          <p className="section-subtitle">
            Du premier contact au bilan : un parcours clair pour les familles
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {etapes.map((etape, index) => (
            <div key={etape.numero} className="relative">
              {/* Connector line */}
              {index < etapes.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-brand-gold/30 z-0" />
              )}
              
              <div className="relative bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300 z-10">
                <div className="text-5xl font-bold text-brand-gold mb-4">
                  {etape.numero}
                </div>
                <h3 className="text-xl font-bold text-brand-ink mb-3">
                  {etape.titre}
                </h3>
                <p className="text-brand-gray leading-relaxed">
                  {etape.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}