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
      // 1. Création de la fiche élève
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

      // 2. Création de la préinscription liée à l'élève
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

      // 3. Succès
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
      {/*