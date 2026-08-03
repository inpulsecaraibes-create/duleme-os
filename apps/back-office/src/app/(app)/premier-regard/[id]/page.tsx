import Link from "next/link";
import { notFound } from "next/navigation";
import { eq, getDb, isDbConfigured, premierRegard } from "@duleme/database";
import { ConfirmSubmit } from "@/components/ConfirmSubmit";
import { LEAD_STAGES, resolveLeadStage } from "../stages";
import { convertLeadToClient, deleteLead, updateLead } from "../actions";

export const dynamic = "force-dynamic";

const inputCls =
  "w-full rounded border border-line bg-paper2 p-2.5 text-[14px] text-ink focus:border-bord focus:outline focus:outline-2 focus:outline-brass";
const labelCls = "block text-[11px] font-medium uppercase tracking-wide text-mut";
const saveBtn =
  "rounded-md bg-bord px-4 py-2 text-[13px] font-semibold text-paper transition-colors hover:bg-bord-deep";

function Field({ label, value }: { label: string; value: string | null }) {
  if (!value) return null;
  return (
    <div>
      <p className={labelCls}>{label}</p>
      <p className="mt-1 whitespace-pre-wrap text-[14px] text-ink">{value}</p>
    </div>
  );
}

export default async function LeadDetailPage({
  params,
}: {
  params: { id: string };
}) {
  if (!isDbConfigured()) notFound();
  const [l] = await getDb()
    .select()
    .from(premierRegard)
    .where(eq(premierRegard.id, params.id))
    .limit(1);
  if (!l) notFound();

  const stage = resolveLeadStage(l.status);
  const name =
    [l.firstName, l.lastName].filter(Boolean).join(" ").trim() || "Sans nom";
  const fmt = (d: Date | null) =>
    d
      ? new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeStyle: "short" }).format(
          new Date(d),
        )
      : null;

  return (
    <div>
      <Link
        href="/premier-regard"
        className="text-[12.5px] text-mut transition-colors hover:text-accent"
      >
        ← Leads Premier Regard
      </Link>

      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="font-serif text-[28px] font-semibold">{name}</h1>
        <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${stage.badge}`}>
          {stage.label}
        </span>
      </div>
      <p className="mt-1 text-[13px] text-mut">Reçu le {fmt(l.createdAt)}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
        {/* PIPELINE + NOTES */}
        <form
          action={updateLead}
          className="rounded-lg border border-line bg-card p-5 shadow-card"
        >
          <input type="hidden" name="id" value={l.id} />
          <p className="font-serif text-lg font-semibold">Suivi</p>

          <div className="mt-4">
            <label className={labelCls}>Étape du pipeline</label>
            <select name="status" defaultValue={stage.value} className={`mt-1 ${inputCls}`}>
              {LEAD_STAGES.map((sg) => (
                <option key={sg.value} value={sg.value}>
                  {sg.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4">
            <label className={labelCls}>Notes de suivi (privées)</label>
            <textarea
              name="notes"
              rows={5}
              defaultValue={l.notes ?? ""}
              placeholder="Vos notes sur ce lead : échanges, relances, contexte…"
              className={`mt-1 ${inputCls} resize-y`}
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button type="submit" className={saveBtn}>
              Enregistrer
            </button>
            <form action={deleteLead}>
              <input type="hidden" name="id" value={l.id} />
              <ConfirmSubmit message="Supprimer définitivement ce lead ?">
                Supprimer
              </ConfirmSubmit>
            </form>
          </div>

          {l.status !== "converti" ? (
            <div className="mt-5 border-t border-line pt-4">
              <p className="text-[13px] text-mut">
                Ce lead devient client&nbsp;? Créez sa fiche en un clic (avec dossier
                Drive).
              </p>
              <form action={convertLeadToClient} className="mt-3">
                <input type="hidden" name="id" value={l.id} />
                <button
                  type="submit"
                  className="rounded-md border border-bord px-4 py-2 text-[13px] font-semibold text-bord transition-colors hover:bg-bord hover:text-paper"
                >
                  Convertir en client →
                </button>
              </form>
            </div>
          ) : (
            <p className="mt-5 border-t border-line pt-4 text-[13px] text-ok">
              ✓ Ce lead a été converti en client.
            </p>
          )}
        </form>

        {/* RÉPONSES */}
        <div className="rounded-lg border border-line bg-card p-5 shadow-card">
          <p className="font-serif text-lg font-semibold">Ses réponses</p>
          <div className="mt-4 flex flex-col gap-4">
            <Field label="Métier" value={l.metier} />
            <Field label="Situation" value={l.situation} />
            <Field label="Réponse 1" value={l.q1} />
            <Field label="Réponse 2" value={l.q2} />
            <Field label="Réponse 3" value={l.q3} />
            <Field label="Chiffre d'affaires" value={l.revenueRange} />
            <Field label="Rémunération" value={l.remunerationRange} />
            {l.openText ? (
              <div className="rounded-lg border border-line bg-paper2 p-3">
                <p className={labelCls}>Verbatim (mot pour mot)</p>
                <p className="mt-1 whitespace-pre-wrap font-serif text-[15px] italic text-accent">
                  « {l.openText} »
                </p>
              </div>
            ) : null}
            <Field label="Email" value={l.email} />
            {l.bookedAt ? (
              <div>
                <p className={labelCls}>Rendez-vous réservé</p>
                <p className="mt-1 text-[14px] text-ink">{fmt(l.bookedAt)}</p>
                {l.meetLink ? (
                  <a
                    href={l.meetLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[13px] text-accent underline-offset-2 hover:underline"
                  >
                    Lien de l&apos;échange ↗
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
