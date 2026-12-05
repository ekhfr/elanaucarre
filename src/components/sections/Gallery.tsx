export function Gallery() {
  // Placeholder pour vos photos
  const photos = [
    { id: 1, alt: "Séance de maths en petit groupe" },
    { id: 2, alt: "Explication au tableau" },
    { id: 3, alt: "Élèves en train de travailler" },
    { id: 4, alt: "Exercices personnalisés" },
    { id: 5, alt: "Ambiance studieuse" },
    { id: 6, alt: "Progression individuelle" },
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

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="relative aspect-square bg-gradient-to-br from-brand-blue/10 to-brand-gold/10 rounded-xl overflow-hidden group cursor-pointer"
            >
              {/* Placeholder - Remplacez par vos vraies photos */}
              <div className="absolute inset-0 flex items-center justify-center bg-brand-soft">
                <div className="text-center p-4">
                  <div className="text-6xl mb-2">📸</div>
                  <p className="text-sm text-brand-gray">{photo.alt}</p>
                  <p className="text-xs text-brand-gray/60 mt-2">
                    Photo {photo.id}
                  </p>
                </div>
              </div>
              
              {/* Overlay au hover */}
              <div className="absolute inset-0 bg-brand-blue/0 group-hover:bg-brand-blue/20 transition-colors duration-300" />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-brand-gray">
            💡 <strong>À remplacer par vos photos</strong> dans le dossier <code className="bg-brand-soft px-2 py-1 rounded">/public/photos/</code>
          </p>
        </div>
      </div>
    </section>
  );
}