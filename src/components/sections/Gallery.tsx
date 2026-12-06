export function Gallery() {
  const photos = [
    { id: 1, label: "Séance de maths en petit groupe" },
    { id: 2, label: "Explication au tableau" },
    { id: 3, label: "Élèves en train de travailler" },
    { id: 4, label: "Exercices personnalisés" },
    { id: 5, label: "Ambiance studieuse" },
    { id: 6, label: "Progression individuelle" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Nos ateliers en images</h2>
          <p className="section-subtitle">
            Découvrez l'ambiance de nos séances
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-md bg-brand-petrole-pale flex items-center justify-center group"
            >
              <div className="text-center p-4">
                <div className="text-4xl mb-2">📸</div>
                <p className="text-sm text-brand-petrole font-medium">{photo.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}