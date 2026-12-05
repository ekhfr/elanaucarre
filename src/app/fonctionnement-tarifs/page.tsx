import { Check, Clock, MapPin, Users, Calendar } from "lucide-react";
import Link from "next/link";

export default function TarifsPage() {
  return (
    <div className="pt-10">
      {/* Header */}
      <section className="bg-brand-soft py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="section-title">Fonctionnement & Tarifs</h1>
          <p className="section-subtitle">Une formule simple, transparente et sans engagement.</p>
        </div>
      </section>

      {/* Prix */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-brand-blue to-brand-blue-light rounded-3xl shadow-2xl p-10 md:p-16 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Le cycle de 4 séances</h2>
            <div className="flex items-baseline justify-center space-x-2 mb-4">
              <span className="text-6xl md:text-7xl font-bold text-brand-gold">160€</span>
              <span className="text-2xl">TTC</span>
            </div>
            <p className="text-xl text-blue-100 mb-8">Soit 40€ la séance de 2 heures</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
              {[
                "8h d'accompagnement",
                "4 à 6 élèves par groupe",
                "Créneau hebdomadaire fixe",
                "Bilan individuel inclus"
              ].map((item) => (
                <div key={item} className="flex items-start space-x-2">
                  <Check className="text-brand-gold flex-shrink-0 mt-1" size={20} />
                  <span className="text-blue-50">{item}</span>
                </div>
              ))}
            </div>
            
            <Link href="/preinscription" className="btn-secondary mt-10 inline-block">
              Préinscrire mon enfant
            </Link>
          </div>
        </div>
      </section>

      {/* Déroulé d'une séance */}
      <section className="py-20 bg-brand-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Une séance de 2 heures, deux temps complémentaires</h2>
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl font-bold text-brand-blue">55 min</div>
                <h3 className="text-2xl font-bold text-brand-ink">Travaux dirigés</h3>
              </div>
              <p className="text-brand-gray text-lg">
                Un professeur prépare les notions, les exercices et les méthodes selon les objectifs du groupe.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl font-bold text-brand-gold">10 min</div>
                <h3 className="text-2xl font-bold text-brand-ink">Pause</h3>
              </div>
              <p className="text-brand-gray text-lg">
                Un temps de respiration pour assimiler et se préparer à la suite.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg md:col-span-2">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl font-bold text-brand-blue">55 min</div>
                <h3 className="text-2xl font-bold text-brand-ink">Atelier personnalisé</h3>
              </div>
              <p className="text-brand-gray text-lg">
                Devoirs, préparation d'un contrôle, consolidation ou problèmes d'approfondissement. L'atelier est conseillé selon les besoins et les places disponibles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Infos pratiques */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Informations pratiques</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center p-6">
              <Users className="mx-auto text-brand-blue mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2"><p className="text-brand-gray">
  Tous les niveaux du collège (6e à 3e) et du lycée (2de à Terminale). 
  Groupes constitués par niveau et objectifs.
</p></h3>
              <p className="text-brand-gray">Tous les niveaux, avec une spécialisation pour les élèves de 3e, 2de et 1re. Groupes constitués par niveau et objectifs.</p>
            </div>
            <div className="text-center p-6">
              <Calendar className="mx-auto text-brand-blue mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Quand ?</h3>
              <p className="text-brand-gray">Le week-end (samedi et dimanche). Dates et horaires précis communiqués après la préinscription.</p>
            </div>
            <div className="text-center p-6">
              <MapPin className="mx-auto text-brand-blue mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Où ?</h3>
              <p className="text-brand-gray">En présentiel, au centre-ville de Strasbourg. L'adresse exacte est communiquée avant toute inscription.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}