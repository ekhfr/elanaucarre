import { Heart, Shield, Award } from "lucide-react";

export default function AssociationPage() {
  const valeurs = [
    { icon: Heart, title: "Bienveillance", desc: "Créer un climat de confiance où l'erreur est une étape normale de l'apprentissage." },
    { icon: Shield, title: "Exigence", desc: "Viser l'excellence par la rigueur, la méthode et le goût de l'effort." },
    { icon: Award, title: "Réussite", desc: "Donner à chaque élève les clés pour devenir autonome et atteindre ses objectifs." },
  ];

  return (
    <div className="pt-10">
      {/* Header */}
      <section className="bg-brand-soft py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="section-title">L'Association Élan au Carré</h1>
          <p className="section-subtitle">
            Un projet éducatif ambitieux et humain, au service de la réussite des élèves.
          </p>
        </div>
      </section>

      {/* Projet éducatif */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-brand-ink mb-6">Notre projet éducatif</h2>
          <p className="text-lg text-brand-gray leading-relaxed mb-6">
            Élan au Carré est née de la volonté de proposer une alternative de qualité au soutien scolaire traditionnel. Nous croyons que les mathématiques ne sont pas une fatalité, mais un langage qui s'apprend, se comprend et se maîtrise.
          </p>
          <p className="text-lg text-brand-gray leading-relaxed">
            Notre approche repose sur des groupes réduits (4 à 6 élèves), permettant un véritable suivi personnalisé, tout en bénéficiant de la dynamique collective et de l'émulation d'un groupe classe.
          </p>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-20 bg-brand-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Nos valeurs</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {valeurs.map((v) => (
              <div key={v.title} className="bg-white p-8 rounded-2xl shadow-md text-center">
                <div className="w-16 h-16 mx-auto bg-brand-gold/10 rounded-full flex items-center justify-center mb-6">
                  <v.icon className="text-brand-gold" size={32} />
                </div>
                <h3 className="text-xl font-bold text-brand-ink mb-3">{v.title}</h3>
                <p className="text-brand-gray">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-title">Une équipe pédagogique engagée</h2>
          <p className="text-lg text-brand-gray leading-relaxed mt-6">
            Nos intervenants sont des enseignants passionnés, sélectionnés pour leur pédagogie, leur maîtrise des programmes scolaires et leur capacité à s'adapter au rythme de chaque élève. 
            Ils sont là pour transmettre, mais aussi pour écouter, encourager et faire grandir.
          </p>
        </div>
      </section>
    </div>
  );
}