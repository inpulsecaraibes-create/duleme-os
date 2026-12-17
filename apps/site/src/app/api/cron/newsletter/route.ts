import { NextResponse } from "next/server";
import { sendCampaign } from "@duleme/connectors";
import { getLiveArticles } from "@/content/faux-dilemme";
import { newsletterEmail } from "@/lib/newsletter";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Newsletter automatique du média « Le Faux Dilemme ».
 * Exécuté 1×/jour (Vercel Cron). Le jour où un article est mis en ligne
 * (même date que son `publishAt`, soit le 8 du mois), une campagne Brevo est
 * créée et envoyée à la liste newsletter. Les autres jours : rien.
 *
 * Dégradable : sans BREVO_API_KEY ou sans BREVO_NEWSLETTER_LIST_ID, aucun
 * envoi n'est déclenché — impossible d'envoyer un e-mail par accident.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const listId = Number(process.env.BREVO_NEWSLETTER_LIST_ID);
  if (!Number.isFinite(listId) || listId <= 0) {
    return NextResponse.json({ ok: true, sent: 0, reason: "no-newsletter-list" });
  }

  // Article dont la date de mise en ligne est aujourd'hui (UTC).
  const today = new Date().toISOString().slice(0, 10);
  const due = getLiveArticles().find(
    (a) => a.publishAt && a.publishAt.slice(0, 10) === today,
  );
  if (!due) return NextResponse.json({ ok: true, sent: 0 });

  const { subject, html } = newsletterEmail(due);
  try {
    const res = await sendCampaign({
      name: `Newsletter — ${due.title} (${today})`,
      subject,
      htmlContent: html,
      listId,
    });
    return NextResponse.json({ ok: true, sent: res.sent ? 1 : 0, slug: due.slug });
  } catch (e) {
    console.error("[cron/newsletter] échec", e);
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
