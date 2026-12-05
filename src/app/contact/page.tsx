import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-10">
      {/* Header */}
      <section className="bg-brand-soft py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="section-title">Contact & Informations légales</h1>
          <p className="section-subtitle">Une question ? Besoin de renseignements ? Nous sommes à votre écoute.</p>
        </div>
      </section>

      {/* Coordonnées */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <Mail className="mx-auto text-brand-blue mb-4" size={40} />
              <h3 className="font-bold text-brand-ink mb-2">Email</h3>
              <a href="mailto:contact@elanaucarre.fr" className="text-brand-blue hover:underline">contact@elanaucarre.fr</a>
            </div>
            <div className="p-6">
              <Phone className="mx-auto text-brand-blue mb-4" size={40} />
              <h3 className="font-bold text-brand-ink mb-2">Téléphone</h3>
              <a href="tel:+33600000000" className="text-brand-blue hover:underline">06 XX XX XX XX</a>
            </div>
            <div className="p-6">
              <MapPin className="mx-auto text-brand-blue mb-4" size={40} />
              <h3 className="font-bold text-brand-ink mb-2">Adresse</h3>
              <p className="text-brand-gray">Centre-ville de Strasbourg<br/>(Adresse précise communiquée après préinscription)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mentions Légales & RGPD */}
      <section className="py-20 bg-brand-soft" id="mentions">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-brand-ink mb-8">Mentions légales & RGPD</h2>
          
          <div className="bg-white p-8 rounded-2xl shadow-md space-y-6">
            <div>
              <h3 className="text-xl font-bold text-brand-ink mb-2">Éditeur du site</h3>
              <p className="text-brand-gray">
                Association Élan au Carré<br/>
                Siège social : [Adresse à compléter], Strasbourg<br/>
                Email : contact@elanaucarre.fr
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-brand-ink mb-2">Protection des données (RGPD)</h3>
              <p className="text-brand-gray">
                Les informations recueillies via le formulaire de préinscription sont enregistrées dans un fichier informatisé par Élan au Carré. 
                Elles sont conservées pour une durée de [12 mois] et sont destinées à l'équipe des inscriptions et aux responsables pédagogiques habilités.
              </p>
              <p className="text-brand-gray mt-2">
                Conformément à la loi « informatique et libertés », vous pouvez exercer votre droit d'accès aux données vous concernant et les faire rectifier en contactant : <a href="mailto:rgpd@elanaucarre.fr" className="text-brand-blue hover:underline">rgpd@elanaucarre.fr</a>.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-brand-ink mb-2">Hébergement</h3>
              <p className="text-brand-gray">
                Ce site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}