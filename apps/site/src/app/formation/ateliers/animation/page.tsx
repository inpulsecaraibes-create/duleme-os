import type { Metadata } from "next";
import { Container, Eyebrow, Heading, Badge } from "@duleme/ui";
import { ATELIERS_TRIES, INFOS_COMMUNES } from "@/content/ateliers";

// Page INTERNE réservée aux intervenant·e·s : déroulés minutés des ateliers.
// Non indexée, non liée publiquement. À communiquer par lien direct.
export const metadata: Metadata = {
  title: "Déroulés ateliers — espace animation (interne)",
  robots: { index: false, follow: false },
};

export default function AnimationPage() {
  return (
    <main className="py-12">
      <Container>
        <div className="mx-auto max-w-[820px]">
          <Eyebrow>Espace animation · interne</Eyebrow>
          <Heading className="mt-3">Déroulés des ateliers (formateurs)</Heading>
          <p className="mt-4 text-[14.5px] leading-relaxed text-mut">
            Page réservée aux intervenant·e·s. Ces déroulés minutés sont des{" "}
            <strong className="text-ink">propositions à valider</strong> par chaque
            intervenant·e, ils ne figurent pas sur les pages publiques. Rappels
            Qualiopi (voie B) : émargement signé en début <em>et</em> en fin,
            positionnement au début, satisfaction à chaud en fin, certificat de
            réalisation remis à chacun.
          </p>
          <p className="mt-2 text-[13px] text-mut">
            Lieu : {INFOS_COMMUNES.lieu} · {INFOS_COMMUNES.effectif} · référente
            handicap : {INFOS_COMMUNES.referenteHandicap}.
          </p>

          <div className="mt-10 space-y-10">
            {ATELIERS_TRIES.map((a) => (
              <section
                key={a.slug}
                className="rounded-lg border border-line bg-card p-6 shadow-card"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={a.qualiopi ? "accent" : "neutral"}>
                    {a.qualiopi ? "Voie B · Qualiopi" : "Voie A · hors Qualiopi"}
                  </Badge>
                  <Badge tone="neutral">{a.dateLabel}</Badge>
                  <Badge tone="neutral">{a.horaire}</Badge>
                </div>
                <h2 className="mt-3 font-serif text-xl font-semibold text-ink">
                  {a.numero}. {a.titre}
                </h2>
                <p className="mt-1 text-[13.5px] text-mut">
                  {a.intervenants.join(" · ")} — {a.organisme}
                </p>

                {a.deroule ? (
                  <ol className="mt-5 space-y-2">
                    {a.deroule.map((e, i) => (
                      <li
                        key={i}
                        className="grid grid-cols-[130px_1fr] gap-3 text-[14px] leading-relaxed"
                      >
                        <span className="font-medium text-accent">{e.time}</span>
                        <span className="text-ink">{e.label}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <div className="mt-5 text-[14px] leading-relaxed text-ink">
                    <p className="text-[12px] font-semibold uppercase tracking-wide text-mut">
                      Contenu (atelier bien-être, pas de déroulé minuté imposé)
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {(a.contenu ?? []).map((c, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass"
                            aria-hidden
                          />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <p className="mt-5 text-[13px] text-mut">
                  <strong className="text-ink">Ce qu'on emporte :</strong>{" "}
                  {a.livrable}
                </p>
              </section>
            ))}
          </div>
        </div>
      </Container>
    </main>
  );
}
