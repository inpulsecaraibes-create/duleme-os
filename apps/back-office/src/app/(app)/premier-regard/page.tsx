import { desc, getDb, isDbConfigured, premierRegard } from "@duleme/database";
import { resolveLeadStage } from "./stages";
import { LeadRow } from "./LeadRow";

export const dynamic = "force-dynamic";

const fmt = (d: Date | null) =>
  d
    ? new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(new Date(d))
    : "—";

export default async function PremierRegardPage() {
  const rows = isDbConfigured()
    ? await getDb().select().from(premierRegard).orderBy(desc(premierRegard.createdAt))
    : [];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
            Premier Regard · pipeline
          </p>
          <h1 className="mt-1 font-serif text-[28px] font-semibold">Leads Premier Regard</h1>
        </div>
        <span className="rounded-full bg-bord/10 px-3 py-1 text-[12.5px] font-semibold text-accent">
          {rows.length} lead{rows.length > 1 ? "s" : ""}
        </span>
      </div>

      {rows.length === 0 ? (
        <p className="mt-8 rounded-lg border border-dashed border-line bg-card p-10 text-center text-sm text-mut">
          Aucun lead pour l&apos;instant. Ils apparaîtront ici dès qu&apos;un dirigeant
          termine le Premier Regard sur le site.
        </p>
      ) : (
        <div className="mt-8 overflow-hidden rounded-lg border border-line bg-card shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line text-[11px] uppercase tracking-wide text-mut">
                  <th className="px-4 py-3 font-semibold">Nom</th>
                  <th className="px-4 py-3 font-semibold">Situation</th>
                  <th className="px-4 py-3 font-semibold">Statut</th>
                  <th className="px-4 py-3 font-semibold">Reçu le</th>
                  <th className="px-4 py-3 font-semibold">Email</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((l) => {
                  const stage = resolveLeadStage(l.status);
                  const name =
                    [l.firstName, l.lastName].filter(Boolean).join(" ").trim() ||
                    "Sans nom";
                  return (
                    <LeadRow
                      key={l.id}
                      id={l.id}
                      name={name}
                      situation={l.situation || ""}
                      statusLabel={stage.label}
                      statusBadge={stage.badge}
                      when={fmt(l.createdAt)}
                      email={l.email || ""}
                    />
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
