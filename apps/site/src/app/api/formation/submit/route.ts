import { NextResponse } from "next/server";
import { z } from "zod";
import { sendEmail } from "@duleme/connectors";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Libellés lisibles par type de questionnaire (sujet de l'e-mail). */
const KINDS: Record<string, string> = {
  candidature: "Candidature — formation « À l'endroit »",
  positionnement: "Questionnaire de positionnement (entrée)",
  satisfaction: "Questionnaire de satisfaction (sortie)",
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

  const recipients = (process.env.NOTIFY_EMAIL || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  // Dégradable : sans destinataire configuré, on ne bloque pas le visiteur.
  if (recipients.length === 0) {
    console.warn("[formation] NOTIFY_EMAIL absent — réponse non notifiée.");
    return NextResponse.json({ ok: true, notified: false });
  }

  const label = KINDS[data.kind];
  const replyTo = findEmail(data.answers);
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

  try {
    await sendEmail({
      to: recipients.map((email) => ({ email, name: "DULEME AND CIE" })),
      subject: `[Formation] ${label}`,
      replyTo: replyTo ? { email: replyTo } : undefined,
      htmlContent: `
        <h2>${esc(label)}</h2>
        <p>Nouvelle réponse reçue depuis le site.</p>
        <table style="border-collapse:collapse;font-family:system-ui,sans-serif;font-size:14px">${rows}</table>
      `,
    });
    return NextResponse.json({ ok: true, notified: true });
  } catch (e) {
    console.error("[formation] notification Brevo échouée (ignorée)", e);
    // On n'expose pas l'erreur au visiteur : l'expérience reste fluide.
    return NextResponse.json({ ok: true, notified: false });
  }
}
