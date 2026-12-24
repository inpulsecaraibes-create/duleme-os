import { NextResponse } from "next/server";
import { z } from "zod";
import { sendEmail, appendToSheet } from "@duleme/connectors";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Libellés lisibles par type de questionnaire (sujet de l'e-mail). */
const KINDS: Record<string, string> = {
  candidature: "Candidature — formation « À l'endroit »",
  positionnement: "Questionnaire de positionnement (entrée)",
  positionnement_sortie: "Questionnaire de positionnement (sortie)",
  satisfaction: "Questionnaire de satisfaction (à chaud)",
  satisfaction_froid: "Questionnaire de satisfaction (à froid, quelques mois après)",
  atelier: "Inscription — atelier",
};

const schema = z.object({
  kind: z.string().refine((k) => k in KINDS, "Type inconnu."),
  answers: z
    .array(
      z.object({
        question: z.string().max(300),
        answer: z.string().max(5000),
      }),
    )
    .max(60),
});

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Essaie d'extraire un e-mail de contact parmi les réponses (pour replyTo). */
function findEmail(answers: { question: string; answer: string }[]): string | undefined {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const hit = answers.find((a) => re.test(a.answer.trim()));
  return hit?.answer.trim();
}

export async function POST(req: Request) {
  let data: z.infer<typeof schema>;
  try {
    data = schema.parse(await req.json());
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  const label = KINDS[data.kind];
  const replyTo = findEmail(data.answers);
  const horodatage = new Date().toLocaleString("fr-FR", {
    timeZone: "America/Martinique",
  });

  // 1) PERSISTANCE DURABLE (priorité) — ajoute une ligne au Google Sheet.
  //    La demande est conservée même si l'e-mail échoue. Dégradable :
  //    si GOOGLE_SHEET_FORMATION_ID ou l'OAuth Google ne sont pas configurés,
  //    on passe à la notification e-mail.
  let persisted = false;
  const sheetId = process.env.GOOGLE_SHEET_FORMATION_ID;
  if (sheetId) {
    try {
      const row = [
        horodatage,
        label,
        replyTo ?? "",
        ...data.answers.map((a) => a.answer),
      ];
      persisted = await appendToSheet(
        sheetId,
        row,
        process.env.GOOGLE_SHEET_FORMATION_TAB || "Demandes",
      );
    } catch (e) {
      console.error("[formation] écriture Google Sheet échouée", e);
    }
  }

  // 2) NOTIFICATION E-MAIL (en plus de la persistance).
  const recipients = (process.env.NOTIFY_EMAIL || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  let notified = false;
  const rows = data.answers
    .map(
      (a) =>
        `<tr><td style="padding:6px 10px;border:1px solid #E7DECF;vertical-align:top"><strong>${esc(
          a.question,
        )}</strong></td><td style="padding:6px 10px;border:1px solid #E7DECF;white-space:pre-wrap">${esc(
          a.answer,
        ).replace(/\n/g, "<br/>")}</td></tr>`,
    )
    .join("");

  if (recipients.length > 0) {
    try {
      await sendEmail({
        to: recipients.map((email) => ({ email, name: "DULEME AND CIE" })),
        subject: `[Formation] ${label}`,
        replyTo: replyTo ? { email: replyTo } : undefined,
        htmlContent: `
          <h2>${esc(label)}</h2>
          <p>Nouvelle réponse reçue depuis le site (${esc(horodatage)}).</p>
          <table style="border-collapse:collapse;font-family:system-ui,sans-serif;font-size:14px">${rows}</table>
        `,
      });
      notified = true;
    } catch (e) {
      console.error("[formation] notification Brevo échouée", e);
    }
  } else {
    console.warn("[formation] NOTIFY_EMAIL absent — pas de notification e-mail.");
  }

  // La demande n'est validée que si elle a été RÉELLEMENT enregistrée
  // quelque part (Sheet ou e-mail). Sinon, on le dit au visiteur : jamais
  // de « merci » silencieux sur une candidature perdue.
  if (!persisted && !notified) {
    console.error("[formation] demande NON enregistrée (ni Sheet ni e-mail).");
    return NextResponse.json(
      { ok: false, error: "Envoi impossible pour le moment." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, persisted, notified });
}
