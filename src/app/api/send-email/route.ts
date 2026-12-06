import { NextResponse } from "next/server";
import { Resend } from "resend";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ success: false, error: "Clé API manquante" }, { status: 500 });
  }

  try {
    const resend = new Resend(apiKey);
    const body = await request.json();
    const {
      responsableNom, email, telephone,
      elevePrenom, classe, classePrecision,
      parcours, besoins, objectif,
      creneaux, contrainte,
    } = body;

    const parcoursLabels: Record<string, string> = {
      confiance: "Maths Confiance",
      excellence: "Maths Excellence",
      conseil: "Conseil (à définir avec vous)",
    };
    const parcoursLabel = parcoursLabels[parcours] || parcours;

    // ============================================
    // 1. EMAIL DE CONFIRMATION AU PARENT
    // ============================================
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: [email],
      subject: "Préinscription reçue - L'Élan²",
      html: `
        <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff;">
          <!-- Header -->
          <div style="background-color: #0E4D5C; padding: 40px 30px; text-align: center;">
            <div style="display: inline-flex; align-items: center; gap: 12px; margin-bottom: 16px;">
              <div style="width: 48px; height: 48px; background-color: #F28C38; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; color: white; font-family: Georgia, serif;">É</div>
              <div style="text-align: left;">
                <div style="color: white; font-size: 22px; font-weight: bold; line-height: 1.2;">L'Élan²</div>
                <div style="color: #F28C38; font-size: 13px;">Mathématiques · Strasbourg</div>
              </div>
            </div>
            <div style="color: white; font-size: 14px; opacity: 0.9; margin-top: 8px;">Du collège au lycée · Tous niveaux</div>
          </div>

          <!-- Corps -->
          <div style="padding: 40px 30px;">
            <h1 style="color: #0E4D5C; font-size: 26px; margin: 0 0 20px 0; font-weight: bold;">Bonjour ${responsableNom},</h1>
            
            <p style="color: #2B2F3A; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
              Nous avons bien reçu la préinscription de <strong style="color: #0E4D5C;">${elevePrenom}</strong> 
              en classe de <strong style="color: #0E4D5C;">${classe}${classePrecision ? ` (${classePrecision})` : ""}</strong>.
            </p>

            <!-- Récapitulatif -->
            <div style="background-color: #EAF2F4; border-left: 4px solid #0E4D5C; border-radius: 8px; padding: 20px; margin: 24px 0;">
              <div style="color: #0E4D5C; font-size: 14px; font-weight: bold; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.5px;">Récapitulatif de la demande</div>
              
              <div style="margin-bottom: 10px;">
                <div style="color: #2B2F3A; font-size: 13px; margin-bottom: 4px;"><strong>Parcours envisagé</strong></div>
                <div style="color: #0E4D5C; font-size: 15px; font-weight: 600;">${parcoursLabel}</div>
              </div>

              ${besoins && besoins.length > 0 ? `
              <div style="margin-bottom: 10px;">
                <div style="color: #2B2F3A; font-size: 13px; margin-bottom: 4px;"><strong>Besoins prioritaires</strong></div>
                <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                  ${besoins.map((b: string) => `<span style="background-color: #F28C38; color: white; padding: 4px 10px; border-radius: 12px; font-size: 12px;">${b}</span>`).join('')}
                </div>
              </div>
              ` : ''}

              ${creneaux && creneaux.length > 0 ? `
              <div style="margin-bottom: 10px;">
                <div style="color: #2B2F3A; font-size: 13px; margin-bottom: 4px;"><strong>Créneaux souhaités</strong></div>
                <div style="color: #0E4D5C; font-size: 14px;">${creneaux.join(' · ')}</div>
              </div>
              ` : ''}

              ${objectif ? `
              <div>
                <div style="color: #2B2F3A; font-size: 13px; margin-bottom: 4px;"><strong>Objectif particulier</strong></div>
                <div style="color: #0E4D5C; font-size: 14px; font-style: italic;">${objectif}</div>
              </div>
              ` : ''}
            </div>

            <!-- Prochaines étapes -->
            <div style="background-color: #FFF8F0; border: 1px solid #F28C38; border-radius: 8px; padding: 20px; margin: 24px 0;">
              <div style="color: #F28C38; font-size: 14px; font-weight: bold; margin-bottom: 8px;">📅 Prochaines étapes</div>
              <p style="color: #2B2F3A; font-size: 15px; line-height: 1.6; margin: 0;">
                Notre équipe étudie les compatibilités de groupes et vous recontactera 
                <strong>sous 48h</strong> à cette adresse pour vous proposer un créneau adapté.
              </p>
            </div>

            <p style="color: #64748B; font-size: 14px; line-height: 1.6; margin: 20px 0 0 0;">
              En attendant, n'hésitez pas à nous contacter à 
              <a href="mailto:contact@elanaucarre.fr" style="color: #0E4D5C; text-decoration: underline;">contact@elanaucarre.fr</a> 
              si vous avez des questions.
            </p>
          </div>

          <!-- Footer -->
          <div style="background-color: #2B2F3A; color: white; padding: 24px 30px; text-align: center; font-size: 13px;">
            <div style="margin-bottom: 8px;">
              <strong style="color: #F28C38;">L'Élan²</strong> — Des maths pour chaque ambition
            </div>
            <div style="color: #94A3B8; font-size: 12px;">
              © 2026 L'Élan² · Strasbourg · Du collège au lycée
            </div>
          </div>
        </div>
      `,
    });

    // ============================================
    // 2. EMAIL DE NOTIFICATION À L'ÉQUIPE
    // ============================================
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: ["mirleft11-e@yahoo.fr"], // ⚠️ Votre adresse email
      subject: `🆕 Nouvelle préinscription : ${elevePrenom} (${classe})`,
      html: `
        <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff;">
          <!-- Header -->
          <div style="background-color: #0E4D5C; padding: 30px; text-align: center;">
            <div style="color: white; font-size: 20px; font-weight: bold;">🆕 Nouvelle préinscription</div>
            <div style="color: #F28C38; font-size: 14px; margin-top: 4px;">L'Élan² · Dashboard Admin</div>
          </div>

          <!-- Corps -->
          <div style="padding: 30px;">
            <h2 style="color: #0E4D5C; font-size: 22px; margin: 0 0 20px 0;">${elevePrenom} — ${classe}${classePrecision ? ` (${classePrecision})` : ""}</h2>

            <!-- Infos élève -->
            <div style="background-color: #EAF2F4; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
              <div style="color: #0E4D5C; font-size: 13px; font-weight: bold; text-transform: uppercase; margin-bottom: 12px;">👤 Élève</div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                <div>
                  <div style="color: #64748B; font-size: 12px;">Prénom</div>
                  <div style="color: #2B2F3A; font-size: 15px; font-weight: 600;">${elevePrenom}</div>
                </div>
                <div>
                  <div style="color: #64748B; font-size: 12px;">Classe</div>
                  <div style="color: #2B2F3A; font-size: 15px; font-weight: 600;">${classe}${classePrecision ? ` - ${classePrecision}` : ""}</div>
                </div>
                <div>
                  <div style="color: #64748B; font-size: 12px;">Parcours</div>
                  <div style="color: #F28C38; font-size: 15px; font-weight: 600;">${parcoursLabel}</div>
                </div>
                <div>
                  <div style="color: #64748B; font-size: 12px;">Créneaux</div>
                  <div style="color: #2B2F3A; font-size: 14px;">${creneaux?.join(', ') || '-'}</div>
                </div>
              </div>
            </div>

            <!-- Infos responsable -->
            <div style="background-color: #FFF8F0; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
              <div style="color: #F28C38; font-size: 13px; font-weight: bold; text-transform: uppercase; margin-bottom: 12px;">👨‍👩‍👧 Responsable</div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                <div>
                  <div style="color: #64748B; font-size: 12px;">Nom</div>
                  <div style="color: #2B2F3A; font-size: 15px; font-weight: 600;">${responsableNom}</div>
                </div>
                <div>
                  <div style="color: #64748B; font-size: 12px;">Téléphone</div>
                  <div style="color: #2B2F3A; font-size: 15px; font-weight: 600;">
                    <a href="tel:${telephone}" style="color: #0E4D5C; text-decoration: none;">${telephone}</a>
                  </div>
                </div>
              </div>
              <div style="margin-top: 12px;">
                <div style="color: #64748B; font-size: 12px;">Email</div>
                <div style="color: #2B2F3A; font-size: 15px; font-weight: 600;">
                  <a href="mailto:${email}" style="color: #0E4D5C; text-decoration: none;">${email}</a>
                </div>
              </div>
            </div>

            <!-- Besoins -->
            ${besoins && besoins.length > 0 ? `
            <div style="background-color: #F8FAFC; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
              <div style="color: #0E4D5C; font-size: 13px; font-weight: bold; text-transform: uppercase; margin-bottom: 12px;">🎯 Besoins</div>
              <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                ${besoins.map((b: string) => `<span style="background-color: #0E4D5C; color: white; padding: 6px 12px; border-radius: 12px; font-size: 13px;">${b}</span>`).join('')}
              </div>
            </div>
            ` : ''}

            ${objectif ? `
            <div style="background-color: #F8FAFC; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
              <div style="color: #0E4D5C; font-size: 13px; font-weight: bold; text-transform: uppercase; margin-bottom: 8px;">📚 Objectif particulier</div>
              <div style="color: #2B2F3A; font-size: 14px; font-style: italic;">${objectif}</div>
            </div>
            ` : ''}

            ${contrainte ? `
            <div style="background-color: #FEF3C7; border-left: 4px solid #F59E0B; border-radius: 8px; padding: 16px; margin-bottom: 20px;">
              <div style="color: #92400E; font-size: 13px; font-weight: bold; margin-bottom: 4px;">⚠️ Contrainte horaire</div>
              <div style="color: #2B2F3A; font-size: 14px;">${contrainte}</div>
            </div>
            ` : ''}

            <!-- Bouton dashboard -->
            <div style="text-align: center; margin-top: 30px;">
              <a href="https://elanaucarre.fr/admin" style="background-color: #0E4D5C; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 15px; display: inline-block;">
                Voir dans le dashboard admin →
              </a>
            </div>
          </div>

          <!-- Footer -->
          <div style="background-color: #2B2F3A; color: #94A3B8; padding: 20px 30px; text-align: center; font-size: 12px;">
            Notification automatique · L'Élan² · ${new Date().toLocaleDateString('fr-FR')}
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Erreur envoi email:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}