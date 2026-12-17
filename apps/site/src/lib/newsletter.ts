// Contenu + envoi de l'e-mail newsletter, déclenché automatiquement à chaque
// nouvel article. HTML « email-safe » (styles inline, palette Pierre & Bordeaux).
import { sendCampaign } from "@duleme/connectors";
import type { Article } from "@/content/faux-dilemme";
import { getLiveArticles } from "@/content/faux-dilemme";
import { SITE_URL } from "@/lib/structured-data";

const INK = "#2b2420";
const MUT = "#6f6257";
const BORD = "#6f1f2b";
const BRASS = "#b07d4f";
const PAPER = "#f6f1ea";
const LINE = "#e6ddd1";

export function newsletterEmail(a: Article): { subject: string; html: string } {
  const url = `${SITE_URL}/le-faux-dilemme/${a.slug}`;
  const subject = `Le Faux Dilemme — ${a.title}`;
  const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" /></head>
<body style="margin:0;padding:0;background:${PAPER};color:${INK};font-family:Georgia,'Times New Roman',serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER};padding:28px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid ${LINE};border-radius:12px;overflow:hidden;">
        <tr><td style="padding:26px 30px 8px;">
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${BRASS};">Le Faux Dilemme — DULEME AND CIE</div>
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;color:${MUT};margin-top:6px;">${a.axe} · ${a.publication}</div>
        </td></tr>
        <tr><td style="padding:6px 30px 0;">
          <h1 style="margin:10px 0 0;font-size:26px;line-height:1.2;font-weight:600;color:${INK};">${a.title}</h1>
          <p style="margin:16px 0 0;font-size:16px;line-height:1.55;color:${INK};">${a.excerpt}</p>
        </td></tr>
        <tr><td style="padding:24px 30px 4px;">
          <a href="${url}" style="display:inline-block;background:${BORD};color:#ffffff;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:600;padding:12px 22px;border-radius:8px;">Lire l'article →</a>
        </td></tr>
        <tr><td style="padding:22px 30px 26px;">
          <div style="border-top:1px solid ${LINE};padding-top:16px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${MUT};">
            DULEME AND CIE — Cabinet et organisme de formation Qualiopi · Martinique<br />
            <a href="${SITE_URL}/le-faux-dilemme" style="color:${BORD};text-decoration:none;">dulemeandcie.com</a>
            · <span style="color:${MUT};">Vous recevez cet e-mail car vous êtes abonné(e) au Faux Dilemme. Lien de désinscription en bas de ce message.</span>
          </div>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
  return { subject, html };
}

/**
 * Envoie la newsletter si un article est mis en ligne aujourd'hui (le 8).
 * Appelé par le cron quotidien. Dégradable : sans liste Brevo, aucun envoi.
 */
export async function sendScheduledNewsletter(): Promise<{ sent: number; slug?: string }> {
  const listId = Number(process.env.BREVO_NEWSLETTER_LIST_ID);
  if (!Number.isFinite(listId) || listId <= 0) return { sent: 0 };

  const today = new Date().toISOString().slice(0, 10);
  const due = getLiveArticles().find(
    (a) => a.publishAt && a.publishAt.slice(0, 10) === today,
  );
  if (!due) return { sent: 0 };

  const { subject, html } = newsletterEmail(due);
  const res = await sendCampaign({
    name: `Newsletter — ${due.title} (${today})`,
    subject,
    htmlContent: html,
    listId,
  });
  return { sent: res.sent ? 1 : 0, slug: due.slug };
}
