import { NextResponse } from "next/server";
import { sendScheduledNewsletter } from "@/lib/newsletter";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Déclenchement manuel de la newsletter (l'envoi automatique quotidien est
 * assuré par /api/cron/reminders, pour rester à un seul cron Vercel).
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  try {
    const res = await sendScheduledNewsletter();
    return NextResponse.json({ ok: true, ...res });
  } catch (e) {
    console.error("[cron/newsletter] échec", e);
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
