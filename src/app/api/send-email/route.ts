import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      responsableNom,
      email,
      telephone,
      elevePrenom,
      classe,
      classePrecision,
      parcours,
      besoins,
      objectif,
      creneaux,
      contrainte,
    } = body;

    const parcoursLabels: Record<string, string> = {
      confiance: "Maths Confiance",
      excellence: "Maths Excellence",
      conseil: "Conseil (à définir)",
    };

    // Email au parent
    await resend.emails.send({
      from: "L'Élan² <contact@elanaucarre.fr>",
      to: [email],
      subject: "Préinscription reçue - L'Élan²",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #0E4D5C; color: white; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px;">L'Élan²</h1>
            <p style="margin: 10px 0 0; font-size: 16px; opacity: 0.9;">Mathématiques · Strasbourg</p>
          </div>
          <div style="padding: 30px; background-color: #ffffff;">
            <h2 style="color: #0E4D5C; margin-top: 0;">Bonjour ${responsableNom},</h2>
            <p>Nous avons bien reçu la préinscription de <strong>${elevePrenom}</strong> en classe de <strong>${classe}${classePrecision ? ` (${classePrecision})` : ""}</strong>.</p>
            <div style="background-color: #EAF2F4; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 0 0 10px;"><strong>Parcours envisagé :</strong> ${parcoursLabels[parcours] || parcours}</p>
              <p style="margin: 0 0 10px;"><strong>Besoins :</strong> ${besoins?.join(", ") || "Non précisés"}</p>
              <p style="margin: 0;"><strong>Créneaux souhaités :</strong> ${creneaux?.join(", ") || "Non précisés"}</p>
            </div>
            <p>Notre équipe va étudier les compatibilités de groupes et vous recontactera <strong>sous 48h</strong> à cette adresse pour vous proposer un créneau adapté.</p>
            <p style="color: #64748B; font-size: 14px;">En attendant, n'hésitez pas à nous contacter à contact@elanaucarre.fr si vous avez des questions.</p>
          </div>
          <div style="background-color: #2B2F3A; color: white; padding: 20px; text-align: center; font-size: 12px;">
            <p style="margin: 0;">© 2026 L'Élan² - Du collège au lycée</p>
          </div>
        </div>
      `,
    });

    // Email à l'équipe (vous)
    await resend.emails.send({
      from: "L'Élan² <contact@elanaucarre.fr>",
      to: ["mirleft11-e@yahoo.fr"], // ⚠️ Remplacez par votre vraie adresse email
      subject: `🆕 Nouvelle préinscription : ${elevePrenom} (${classe})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0E4D5C;">Nouvelle préinscription reçue</h2>
          <div style="background-color: #EAF2F4; padding: 20px; border-radius: 8px;">
            <p><strong>Élève :</strong> ${elevePrenom}</p>
            <p><strong>Classe :</strong> ${classe}${classePrecision ? ` - ${classePrecision}` : ""}</p>
            <p><strong>Responsable :</strong> ${responsableNom}</p>
            <p><strong>Email :</strong> ${email}</p>
            <p><strong>Téléphone :</strong> ${telephone}</p>
            <p><strong>Parcours :</strong> ${parcoursLabels[parcours] || parcours}</p>
            <p><strong>Besoins :</strong> ${besoins?.join(", ") || "-"}</p>
            <p><strong>Objectif :</strong> ${objectif || "-"}</p>
            <p><strong>Créneaux :</strong> ${creneaux?.join(", ") || "-"}</p>
            <p><strong>Contraintes :</strong> ${contrainte || "-"}</p>
          </div>
          <p><a href="https://elanaucarre.fr/admin" style="background-color: #0E4D5C; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Voir dans le dashboard admin →</a></p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur envoi email:", error);
    return NextResponse.json({ success: false, error: "Erreur lors de l'envoi des emails" }, { status: 500 });
  }
}