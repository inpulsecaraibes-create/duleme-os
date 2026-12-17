import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Eyebrow, Heading, ButtonLink } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ATELIERS_TRIES, getAtelier, INFOS_COMMUNES } from "@/content/ateliers";

export function generateStaticParams() {
  return ATELIERS_TRIES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const a = getAtelier(params.slug);
  if (!a) return { title: "Atelier introuvable" };
  return {
    title: `${a.titre} — Atelier du ${a.dateLabel.replace(" 2026", "")} · DULEME AND CIE`,
    description: `${a.accroche} ${a.description}`.slice(0, 180),
    alternates: { canonical: `/formation/ateliers/${a.slug}` },
    openGraph: {
      title: `${a.titre} — ${a.dateLabel.replace(" 2026", "")}`,
      description: a.accroche,
    },
  };
}

export default function AtelierVentePage({
  params,
}: {
  params: { slug: string };
}) {
  const a = getAtelier(params.slug);
  if (!a) notFound();

  const inscrire = `/formation/ateliers?atelier=${a.slug}#choisir`;
  const dateCourte = a.dateLabel.replace(" 2026", "");
  const badge = a.qualiopi ? "Certifié Qualiopi" : "Bien-être · La belle vie";

  return (
    <>
      <SiteHeader />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-line bg-paper2">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-[480px] w-[480px] rounded-full opacity-70"
            style={{ background: "radial-gradient(circle, rgb(var(--glow)), transparent 68%)" }}
            aria-hidden
          />
          <Container>
            <div className="max-w-[760px] py-14">
              <Link
                href="/formation/ateliers"
                className="text-[13px] text-mut hover:text-accent"
              >
                ← Tous les ateliers
              </Link>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-bord px-3 py-1 text-[12px] font-semibold text-paper">
                  {badge}
                </span>
                <span className="inline-flex items-center rounded-full border border-line bg-paper px-3 py-1 text-[12px] font-medium text-mut">
                  {dateCourte} · {a.horaire}
                </span>
                <span className="inline-flex items-center rounded-full border border-line bg-paper px-3 py-1 text-[12px] font-medium text-mut">
                  12 places
                </span>
              </div>
              <h1 className="mt-5 font-serif text-[32px] font-semibold leading-[1.1] sm:text-[44px]">
                {a.titre}
              </h1>
              <p className="mt-5 font-serif text-[20px] leading-snug text-accent sm:text-[24px]">
                {a.accroche}
              </p>
              <p className="mt-5 max-w-[60ch] text-[16px] leading-relaxed text-mut">
                {a.description}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink href={inscrire}>Réserver ma place →</ButtonLink>
                <span className="text-[14px] text-mut">
                  <strong className="text-ink">250 €</strong> l'atelier · pass 2
                  ateliers <strong className="text-ink">450 €</strong>
                </span>
              </div>
              <p className="mt-3 text-[13px] text-mut">
                Inscription jusqu'au {a.inscriptionAvant} · petit groupe de 12
                personnes maximum.
              </p>
            </div>
          </Container>
        </section>

        {/* POUR QUI */}
        <section className="border-b border-line py-14">
          <Container>
            <div className="mx-auto max-w-[760px]">
              <Eyebrow>C'est pour vous</Eyebrow>
              <Heading size="md" className="mt-3">
                Cet atelier est fait pour vous si…
              </Heading>
              <p className="mt-5 text-[16px] leading-relaxed text-ink">
                {a.publicVise}
              </p>
              <p className="mt-4 text-[14px] text-mut">
                <strong className="text-ink">Prérequis :</strong> {a.prerequis}
              </p>
            </div>
          </Container>
        </section>

        {/* CE QUE VOUS ALLEZ RÉUSSIR */}
        <section className="border-b border-line bg-paper2 py-14">
          <Container>
            <div className="mx-auto max-w-[760px]">
              <Eyebrow>Le résultat</Eyebrow>
              <Heading size="md" className="mt-3">
                {a.qualiopi
                  ? "Ce que vous saurez faire en repartant"
                  : "Ce que vous allez vivre"}
              </Heading>
              <ul className="mt-6 space-y-3">
                {a.objectifs.map((o, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-xl border border-line bg-card p-4"
                  >
                    <span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-bord text-paper"
                      aria-hidden
                    >
                      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 10l3.5 3.5L15 6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="text-[15px] leading-relaxed text-ink">{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        {/* VOUS REPARTEZ AVEC */}
        <section className="border-b border-line py-14">
          <Container>
            <div className="mx-auto max-w-[760px]">
              <div className="rounded-2xl border border-bord/30 bg-card p-8 shadow-card">
                <Eyebrow>Vous repartez avec</Eyebrow>
                <p className="mt-4 font-serif text-[22px] leading-snug text-ink">
                  {a.livrable}
                </p>
                <p className="mt-4 text-[14px] text-mut">
                  Concret, utilisable tout de suite — pas de théorie qui dort dans un
                  carnet.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* OPTION APPLI */}
        {a.option && (
          <section className="border-b border-line bg-paper2 py-14">
            <Container>
              <div className="mx-auto max-w-[760px]">
                <div className="rounded-2xl border border-brass/50 bg-card p-8">
                  <Eyebrow>Pour aller plus loin</Eyebrow>
                  <Heading size="sm" className="mt-3">
                    Prolongez l'atelier pendant 30 jours
                  </Heading>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink">
                    {a.option}
                  </p>
                </div>
              </div>
            </Container>
          </section>
        )}

        {/* EN PRATIQUE */}
        <section className="border-b border-line py-14">
          <Container>
            <div className="mx-auto max-w-[760px]">
              <Eyebrow>En pratique</Eyebrow>
              <Heading size="md" className="mt-3">
                Le déroulé
              </Heading>
              <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                <div>
                  <dt className="text-[12px] font-semibold uppercase tracking-wide text-mut">Quand</dt>
                  <dd className="mt-1 text-[15px] text-ink">{dateCourte} · {a.horaire}</dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold uppercase tracking-wide text-mut">Où</dt>
                  <dd className="mt-1 text-[15px] text-ink">{a.lieu}</dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold uppercase tracking-wide text-mut">Durée</dt>
                  <dd className="mt-1 text-[15px] text-ink">{a.duree} · petit groupe (12 max)</dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold uppercase tracking-wide text-mut">Méthode</dt>
                  <dd className="mt-1 text-[15px] text-ink">{a.methodes}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[12px] font-semibold uppercase tracking-wide text-mut">Animé par</dt>
                  <dd className="mt-1 text-[15px] text-ink">{a.intervenants.join(" · ")}</dd>
                </div>
                {a.partenaire && (
                  <div className="sm:col-span-2">
                    <dt className="text-[12px] font-semibold uppercase tracking-wide text-mut">En collaboration avec</dt>
                    <dd className="mt-1 flex items-center gap-3 text-[15px] text-ink">
                      <span>{a.partenaire}</span>
                      {a.partenaireLogo && (
                        <span
                          className={
                            "inline-flex items-center rounded-md px-2.5 py-1.5 " +
                            (a.partenaireLogoSombre
                              ? "bg-bord"
                              : "bg-paper2 border border-line")
                          }
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={a.partenaireLogo}
                            alt={a.partenaire}
                            className="h-8 w-auto"
                          />
                        </span>
                      )}
                    </dd>
                  </div>
                )}
                {a.evaluation && (
                  <div className="sm:col-span-2">
                    <dt className="text-[12px] font-semibold uppercase tracking-wide text-mut">Évaluation</dt>
                    <dd className="mt-1 text-[15px] text-ink">
                      {a.evaluation} Certificat de réalisation remis à chaque
                      participant.
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </Container>
        </section>

        {/* RÉASSURANCE */}
        <section className="border-b border-line bg-paper2 py-14">
          <Container>
            <div className="mx-auto max-w-[760px]">
              {a.qualiopi ? (
                <div className="rounded-xl border border-line bg-card p-6">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    Une vraie action de formation
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-mut">
                    Cet atelier est porté par{" "}
                    <strong className="text-ink">SAS DULEME AND CIE - Essentio</strong>,
                    organisme certifié Qualiopi : positionnement, émargement,
                    évaluation et{" "}
                    <strong className="text-ink">certificat de réalisation</strong>.
                    Un financement est possible dans certains cas (OPCO, FAF… selon
                    votre statut) — parlons-en au téléphone.
                  </p>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-card p-6">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-ink">
                      En collaboration avec La belle vie by Fabienne REMIR
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-mut">
                      Un atelier bien-être &amp; création, hors Qualiopi, dans un
                      cadre bienveillant et confidentiel.
                    </p>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logo-la-belle-vie.png"
                    alt="La belle vie by Fabienne"
                    className="h-14 w-auto rounded-md"
                  />
                </div>
              )}
              {a.disclaimer && (
                <p className="mt-4 text-[12.5px] italic text-mut">{a.disclaimer}</p>
              )}
            </div>
          </Container>
        </section>

        {/* GARANTIE */}
        <section className="border-b border-line py-14">
          <Container>
            <div className="mx-auto max-w-[760px] rounded-2xl border border-bord/30 bg-card p-8 text-center">
              <span
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-bord text-paper"
                aria-hidden
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3l7 3v6c0 4-3 6.5-7 9-4-2.5-7-5-7-9V6l7-3z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h2 className="mt-4 font-serif text-[22px] font-semibold text-ink">
                Notre garantie
              </h2>
              <p className="mx-auto mt-3 max-w-[50ch] text-[15.5px] leading-relaxed text-ink">
                Si l'atelier ne change rien pour vous, on vous rembourse —{" "}
                <strong>en bon d'achat valable chez nous</strong>. Vous ne prenez
                aucun risque à essayer.
              </p>
            </div>
          </Container>
        </section>

        {/* CTA FINAL */}
        <section className="py-16">
          <Container>
            <div className="mx-auto max-w-[760px] rounded-2xl border border-bord/30 bg-paper2 p-10 text-center">
              <Heading size="md">Vous venez ?</Heading>
              <p className="mx-auto mt-4 max-w-[48ch] text-[15px] leading-relaxed text-mut">
                12 places seulement. On vous rappelle sous 48 h pour confirmer votre
                place et le règlement.
              </p>
              <div className="mt-7 flex flex-col items-center gap-3">
                <ButtonLink href={inscrire}>Réserver ma place →</ButtonLink>
                <span className="text-[14px] text-mut">
                  <strong className="text-ink">250 €</strong> l'atelier · pass 2
                  ateliers <strong className="text-ink">450 €</strong> ·{" "}
                  <strong className="text-ink">+70 €</strong> avec le suivi 30 jours
                </span>
                <span className="text-[13px] text-mut">
                  Inscription jusqu'au {a.inscriptionAvant}
                </span>
              </div>
            </div>
          </Container>
        </section>

        {/* MENTIONS */}
        <section className="border-t border-line py-10">
          <Container>
            <p className="max-w-[80ch] text-[12px] leading-relaxed text-mut">
              {a.qualiopi ? (
                <>
                  Atelier certifié Qualiopi porté par SAS DULEME AND CIE - Essentio —
                  certificat n° QUA008274 (ICPF), valable du 04/03/2025 au
                  03/03/2028. Déclaration d'activité n° 02973615597 —{" "}
                  <strong>cet enregistrement ne vaut pas agrément de l'État</strong>.{" "}
                </>
              ) : (
                <>Atelier bien-être animé en collaboration avec La belle vie by Fabienne REMIR (hors Qualiopi). </>
              )}
              Prix HT, {INFOS_COMMUNES.tva}.{" "}
              <Link href="/legal/cgv" className="underline hover:text-accent">
                Conditions générales
              </Link>
              .
            </p>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
