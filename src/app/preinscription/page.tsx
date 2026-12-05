"use client";

import { useState } from "react";
import { Check, AlertCircle, Send, Calendar, User, BookOpen } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function PreinscriptionPage() {
  const [formData, setFormData] = useState({
    responsableNom: "",
    email: "",
    telephone: "",
    elevePrenom: "",
    classe: "",
    classePrecision: "",
    parcours: "",
    besoins: [] as string[],
    objectif: "",
    creneaux: [] as string[],
    contrainte: "",
    rgpd: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      if (name === "rgpd") {
        setFormData({ ...formData, rgpd: checked });
      } else {
        const currentArray = formData[name as keyof typeof formData] as string[];
        setFormData({
          ...formData,
          [name]: checked
            ? [...currentArray, value]
            : currentArray.filter((item) => item !== value),
        });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const { data: eleveData, error: eleveError } = await supabase
        .from("eleves")
        .insert([
          {
            prenom: formData.elevePrenom,
            classe: formData.classe,
            specialite: formData.classePrecision || null,
          },
        ])
        .select()
        .single();

      if (eleveError) throw eleveError;

      const { error: preinscError } = await supabase.from("preinscriptions").insert([
        {
          responsable_nom: formData.responsableNom,
          responsable_email: formData.email,
          responsable_telephone: formData.telephone,
          eleve_id: eleveData.id,
          parcours: formData.parcours,
          besoins: formData.besoins,
          objectif_particulier: formData.objectif || null,
          creneaux: formData.creneaux,
          autre_contrainte: formData.contrainte || null,
          rgpd_accepte: formData.rgpd,
        },
      ]);

      if (preinscError) throw preinscError;

      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch (error) {
      console.error("Erreur lors de l'envoi :", error);
      setErrorMsg("Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter par email.");
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-brand-petrole-pale flex items-center justify-center p-4 pt-32">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl max-w-2xl w-full text-center">
          <div className="w-20 h-20 bg-brand-vert/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="text-brand-vert" size={40} />
          </div>
          <h2 className="text-3xl font-bold text-brand-petrole mb-4 font-display">Préinscription envoyée !</h2>
          <p className="text-lg text-brand-anthracite mb-6">
            Merci pour votre confiance. Nous avons bien reçu votre demande.
          </p>
          <p className="text-brand-anthracite/70">
            Notre équipe va étudier les compatibilités de groupes et vous recontactera sous 48h à l'adresse <strong>{formData.email}</strong> pour vous proposer un créneau.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-10 pb-20 bg-brand-petrole-pale min-h-screen">
      <section className="bg-white py-16 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-brand-petrole mb-4 font-display">
            Préinscription aux ateliers
          </h1>
          <p className="text-xl text-brand-anthracite/70 mb-8">
            3e • 2de • 1re | Maths Confiance & Maths Excellence
          </p>
          <div className="bg-brand-petrole-pale border-l-4 border-brand-petrole p-6 rounded-r-xl text-left max-w-3xl mx-auto">
            <div className="flex items-start space-x-3">
              <AlertCircle className="text-brand-petrole flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold text-brand-petrole mb-1">Gratuit et sans engagement</h3>
                <p className="text-brand-anthracite/70 text-sm">
                  Cette préinscription permet de former des groupes compatibles et de vous proposer un créneau.
                  Elle ne réserve pas encore une place. Pack de 4 séances à 160 € confirmé après constitution du groupe.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {errorMsg && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-xl text-red-700">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-brand-petrole/10 rounded-full flex items-center justify-center">
                <User className="text-brand-petrole" size={20} />
              </div>
              <h2 className="text-2xl font-bold text-brand-petrole font-display">1. Responsable légal</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-brand-anthracite mb-1">
                  Nom et prénom <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="responsableNom"
                  required
                  value={formData.responsableNom}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-petrole focus:ring-2 focus:ring-brand-petrole/20 outline-none transition"
                  placeholder="Votre nom complet"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brand-anthracite mb-1">
                    Adresse e-mail <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-petrole focus:ring-2 focus:ring-brand-petrole/20 outline-none transition"
                    placeholder="exemple@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-anthracite mb-1">
                    Numéro de téléphone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="telephone"
                    required
                    value={formData.telephone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-petrole focus:ring-2 focus:ring-brand-petrole/20 outline-none transition"
                    placeholder="06 00 00 00 00"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-brand-orange/10 rounded-full flex items-center justify-center">
                <BookOpen className="text-brand-orange" size={20} />
              </div>
              <h2 className="text-2xl font-bold text-brand-petrole font-display">2. Élève et besoins</h2>
            </div>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brand-anthracite mb-1">
                    Prénom de l'élève <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="elevePrenom"
                    required
                    value={formData.elevePrenom}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-petrole focus:ring-2 focus:ring-brand-petrole/20 outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-anthracite mb-1">
                    Classe actuelle <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="classe"
                    required
                    value={formData.classe}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-petrole focus:ring-2 focus:ring-brand-petrole/20 outline-none transition bg-white"
                  >
                    <option value="">Sélectionnez...</option>
                    <option value="3e">3e</option>
                    <option value="2de">2de</option>
                    <option value="1re">1re générale</option>
                  </select>
                </div>
              </div>

              {formData.classe === "1re" && (
                <div>
                  <label className="block text-sm font-medium text-brand-anthracite mb-1">
                    Préciser la spécialité / filière
                  </label>
                  <input
                    type="text"
                    name="classePrecision"
                    value={formData.classePrecision}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-petrole focus:ring-2 focus:ring-brand-petrole/20 outline-none transition"
                    placeholder="Ex: Spécialité Maths, Tronc commun..."
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-brand-anthracite mb-3">
                  Parcours envisagé <span className="text-red-500">*</span>
                </label>
                <div className="grid md:grid-cols-3 gap-3">
                  {[
                    { val: "confiance", label: "Maths Confiance", desc: "Consolider les bases" },
                    { val: "excellence", label: "Maths Excellence", desc: "Approfondir" },
                    { val: "conseil", label: "Conseil", desc: "Je ne sais pas encore" },
                  ].map((p) => (
                    <label
                      key={p.val}
                      className={`flex flex-col p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        formData.parcours === p.val
                          ? "border-brand-orange bg-brand-orange/10"
                          : "border-gray-200 hover:border-brand-petrole/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="parcours"
                        value={p.val}
                        required
                        checked={formData.parcours === p.val}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <span className="font-bold text-brand-anthracite">{p.label}</span>
                      <span className="text-xs text-brand-anthracite/70 mt-1">{p.desc}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-anthracite mb-3">
                  Besoins prioritaires <span className="text-red-500">*</span> (plusieurs choix)
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {["Revoir les bases", "Comprendre le cours", "Préparer les contrôles", "Travailler les devoirs", "Approfondir"].map((besoin) => (
                    <label key={besoin} className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        name="besoins"
                        value={besoin}
                        checked={formData.besoins.includes(besoin)}
                        onChange={handleChange}
                        className="w-5 h-5 text-brand-petrole rounded focus:ring-brand-petrole"
                      />
                      <span className="text-brand-anthracite">{besoin}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-anthracite mb-1">
                  Chapitre ou objectif particulier (facultatif)
                </label>
                <input
                  type="text"
                  name="objectif"
                  value={formData.objectif}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-petrole focus:ring-2 focus:ring-brand-petrole/20 outline-none transition"
                  placeholder="Ex: Les fonctions dérivées, les vecteurs..."
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-brand-petrole/10 rounded-full flex items-center justify-center">
                <Calendar className="text-brand-petrole" size={20} />
              </div>
              <h2 className="text-2xl font-bold text-brand-petrole font-display">3. Disponibilités</h2>
            </div>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-brand-anthracite mb-3">
                  Créneaux possibles <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {["Samedi matin", "Samedi après-midi", "Dimanche matin", "Dimanche après-midi"].map((creneau) => (
                    <label key={creneau} className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        name="creneaux"
                        value={creneau}
                        checked={formData.creneaux.includes(creneau)}
                        onChange={handleChange}
                        className="w-5 h-5 text-brand-petrole rounded focus:ring-brand-petrole"
                      />
                      <span className="text-brand-anthracite">{creneau}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-anthracite mb-1">
                  Autre contrainte ou préférence horaire (facultatif)
                </label>
                <textarea
                  name="contrainte"
                  value={formData.contrainte}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-petrole focus:ring-2 focus:ring-brand-petrole/20 outline-none transition resize-none"
                  placeholder="Ex: Disponible qu'à partir de 11h le samedi..."
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
            <label className="flex items-start space-x-3 mb-8 cursor-pointer">
              <input
                type="checkbox"
                name="rgpd"
                required
                checked={formData.rgpd}
                onChange={handleChange}
                className="w-5 h-5 text-brand-petrole rounded focus:ring-brand-petrole mt-1"
              />
              <span className="text-sm text-brand-anthracite/70">
                J'ai pris connaissance de la politique de confidentialité. J'accepte que mes données soient utilisées uniquement pour traiter ma demande de préinscription et me proposer un groupe adapté. <span className="text-red-500">*</span>
              </span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-brand-orange text-brand-anthracite py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-brand-anthracite"></div>
                  <span>Envoi en cours...</span>
                </>
              ) : (
                <>
                  <Send size={20} />
                  <span>Envoyer ma préinscription</span>
                </>
              )}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}