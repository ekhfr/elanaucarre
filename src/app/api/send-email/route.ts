import { NextResponse } from "next/server";
import { Resend } from "resend";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: Request) {
  console.log("=== DÉBUT API SEND-EMAIL ===");
  
  const apiKey = process.env.RESEND_API_KEY;
  console.log("Clé API présente :", !!apiKey);
  console.log("Clé API commence par re_ :", apiKey?.startsWith("re_"));
  console.log("Longueur clé :", apiKey?.length);

  if (!apiKey) {
    console.error("❌ RESEND_API_KEY manquante !");
    return NextResponse.json(
      { success: false, error: "Clé API Resend manquante" },
      { status: 500 }
    );
  }

  try {
    const resend = new Resend(apiKey);

    const body = await request.json();
    console.log("Body reçu :", JSON.stringify(body, null, 2));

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

    // 1. Email au parent
    console.log("📧 Envoi email au parent :", email);
    const parentResult = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: [email],
      subject: "Préinscription reçue - L'Élan²",
      html: `<p>Bonjour ${responsableNom}, nous avons bien reçu la préinscription de ${elevePrenom}.</p>`,
    });
    console.log("✅ Email parent envoyé :", parentResult);

    // 2. Email à l'équipe
    console.log("📧 Envoi email à l'équipe");
    const teamResult = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: ["mirleft11-e@yahoo.fr"],
      subject: `🆕 Nouvelle préinscription : ${elevePrenom} (${classe})`,
      html: `<p>Nouvelle préinscription : ${elevePrenom} en ${classe}</p>`,
    });
    console.log("✅ Email équipe envoyé :", teamResult);

    console.log("=== FIN API SEND-EMAIL (SUCCÈS) ===");
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("❌ ERREUR SEND-EMAIL :", error.message);
    console.error("Détails :", JSON.stringify(error));
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
