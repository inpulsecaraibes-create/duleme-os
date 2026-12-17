import type { Metadata } from "next";
import Link from "next/link";
import { Container, Eyebrow, Heading, ButtonLink, Badge } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ATELIERS_TRIES, INFOS_COMMUNES, type Atelier } from "@/content/ateliers";

export const metadata: Metadata = {
  title: "Les ateliers de l'entre-deux-fêtes — 22 au 30 décembre 2026",
  description:
    "Neuf ateliers de 4 heures, du 22 au 30 décembre 2026 à Palmiste (Le Lamentin). Énergie, prise de parole, IA, Instagram, YouTube, activité complémentaire… 250 € l'atelier, 450 € le pass 2 ateliers.",
  alternates: { canonical: "/formation/ateliers" },
  openGraph: {
    title: "Les ateliers de l'entre-deux-fêtes — DULEME AND CIE",
    description:
      "Neuf ateliers de 4 heures, du 22 au 30 décembre 2026 à Palmiste (Le Lamentin).",
  },
};

function AtelierCard({ a }: { a: Atelier }) {
  return (
    <article
      id={a.slug}
      className="scroll-mt-24 rounded-lg border border-line bg-card p-6 shadow-card sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-2">
        {a.qualiopi ? (
          <Badge tone="accent">Certifié Qualiopi</Badge>
        ) : (
          <Badge tone="neutral">Atelier bien-être</Badge>
        )}
        <Badge tone="neutral">{a.dateLabel}</Badge>
        <Badge tone="neutral">{a.horaire}</Badge>
      </div>

      <h3 className="mt-4 font-serif text-[22px] font-semibold leading-tight text-ink sm:text-[26px]">
        {a.titre}
      </h3>
      <p className="mt-3 text-[15.5px] leading-relaxed text-mut">{a.description}</p>

      <div className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-wide text-mut">
            Pour qui
          </p>
          <p className="mt-1 text-[14.5px] leading-relaxed text-ink">
            {a.publicVise}
          </p>
        </div>
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-wide text-mut">
            Prérequis
          </p>
          <p className="mt-1 text-[14.5px] leading-relaxed text-ink">
            {a.prerequis}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-[12px] font-semibold uppercase tracking-wide text-mut">
          {a.qualiopi ? "Objectifs — à la fin, vous êtes capable de :" : "Objectifs"}
        </p>
        <ul className="mt-2 space-y-2">
          {a.objectifs.map((o, i) => (
            <li
              key={i}
              className="flex gap-2.5 text-[14.5px] leading-relaxed text-ink"
            >
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass"
                aria-hidden
              />
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-wide text-mut">
            Méthodes
          </p>
          <p className="mt-1 text-[14.5px] leading-relaxed text-ink">
            {a.methodes}
          </p>
        </div>
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-wide text-mut">
            Ce qu'on emporte
          </p>
          <p className="mt-1 text-[14.5px] leading-relaxed text-ink">
            {a.livrable}
          </p>
        </div>
      </div>

      {a.evaluation && (
        <div className="mt-6">
          <p className="text-[12px] font-semibold uppercase tracking-wide text-mut">
            Évaluation
          </p>
          <p className="mt-1 text-[14.5px] leading-relaxed text-ink">
            {a.evaluation} Un <strong>certificat de réalisation</strong> est remis
            à chaque participant.
          </p>
        </div>
      )}

      <div className="mt-7 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[14.5px] text-ink">
            <strong>{a.intervenants.join(" · ")}</strong>
          </p>
          <p className="mt-1 text-[13px] text-mut">
            {a.duree} · {a.lieu} · {a.organisme}
            {a.qualiopi ? ", certifié Qualiopi" : " (hors Qualiopi)"}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-serif text-xl font-semibold text-ink">{a.tarif}</p>
          <p className="text-[12px] text-mut">pass 2 ateliers : 450 €</p>
        </div>
      </div>

      <div className="mt-5">
        <ButtonLink href="/formation/atelier">S'inscrire à cet atelier →</ButtonLink>
        <p className="mt-2 text-[12px] text-mut">
          Inscription avant le {a.inscriptionAvant}. {INFOS_COMMUNES.tva}.
        </p>
      </div>
    </article>
  );
}

export default function AteliersPage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* HERO */}
        <section className="border-b border-line bg-paper2">
          <Container>
            <div className="max-w-[760px] py-14">
              <Eyebrow>Édition de décembre 2026 · Palmiste, Le Lamentin</Eyebrow>
              <h1 className="mt-4 font-serif text-[32px] font-semibold leading-[1.1] sm:text-[42px]">
                Les ateliers de l'entre-deux-fêtes
              </h1>
              <p className="mt-6 text-[17px] leading-relaxed text-mut">
                Neuf ateliers de quatre heures, du 22 au 30 décembre, pour
                profiter de cette parenthèse et attaquer 2027 à l'endroit. Des
                formats courts et concrets : on fait, et vous repartez avec un
                livrable utilisable tout de suite.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/formation/atelier">S'inscrire →</ButtonLink>
                <ButtonLink href="#infos" variant="line">
                  Infos pratiques
                </ButtonLink>
              </div>
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-mut">
                <span>✓ 4 heures · présentiel · petit groupe</span>
                <span>
                  ✓ <strong className="text-ink">250 €</strong> l'atelier ·{" "}
                  <strong className="text-ink">450 €</strong> le pass 2
                </span>
                <span>✓ 6 ateliers certifiés Qualiopi</span>
              </div>
            </div>
          </Container>
        </section>

        {/* LISTE */}
        <section className="py-14">
          <Container>
            <div className="mx-auto grid max-w-[880px] gap-6">
              {ATELIERS_TRIES.map((a) => (
                <AtelierCard key={a.slug} a={a} />
              ))}
            </div>
          </Container>
        </section>

        {/* INFOS PRATIQUES & QUALIOPI */}
        <section id="infos" className="border-t border-line bg-paper2 py-14">
          <Container>
            <div className="mx-auto max-w-[880px]">
              <Eyebrow>Infos pratiques</Eyebrow>
              <Heading size="md" className="mt-3">
                Tout ce qu'il faut savoir
              </Heading>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="rounded-lg border border-line bg-card p-6">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    Lieu, durée, tarif
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-[14.5px] text-mut">
                    <li>{INFOS_COMMUNES.lieu}</li>
                    <li>{INFOS_COMMUNES.duree} par atelier</li>
                    <li>{INFOS_COMMUNES.effectif}</li>
                    <li>
                      <strong className="text-ink">250 €</strong> l'atelier ·{" "}
                      <strong className="text-ink">450 €</strong> le pass 2
                      ateliers
                    </li>
                    <li>{INFOS_COMMUNES.tva}</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-line bg-card p-6">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    Inscription &amp; délais
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-mut">
                    {INFOS_COMMUNES.delaisAcces} L'inscription se fait{" "}
                    <Link
                      href="/formation/atelier"
                      className="underline hover:text-accent"
                    >
                      via le formulaire en ligne
                    </Link>
                    . Nous vous rappelons pour confirmer votre place.
                  </p>
                </div>
                <div className="rounded-lg border border-line bg-card p-6">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    Accessibilité &amp; handicap
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-mut">
                    {INFOS_COMMUNES.accessibilite}
                  </p>
                  <p className="mt-2 text-[14px] text-ink">
                    <strong>Référente handicap :</strong>{" "}
                    {INFOS_COMMUNES.referenteHandicap}
                  </p>
                </div>
                <div className="rounded-lg border border-line bg-card p-6">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    Réclamations
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-mut">
                    {INFOS_COMMUNES.reclamations}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-line bg-card p-6">
                <h3 className="font-serif text-lg font-semibold text-ink">
                  Qualiopi &amp; organismes
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-mut">
                  Six ateliers (prise de parole, tableau de bord, Instagram,
                  YouTube, activité complémentaire, IA en entreprise) sont des{" "}
                  <strong className="text-ink">actions de formation portées par
                  SAS DULEME AND CIE - Essentio</strong>, organisme certifié
                  Qualiopi —
                  positionnement à l'entrée, feuille d'émargement, évaluation et{" "}
                  <strong className="text-ink">certificat de réalisation</strong>,
                  et financement possible dans certains cas (selon votre statut et
                  votre organisme : OPCO, FAF…).
                </p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-mut">
                  Trois ateliers (énergie, chansons, sommeil de l'enfant) relèvent
                  du bien-être, de la création ou de la parentalité : ils sont
                  portés par <strong className="text-ink">La belle vie by Fabienne
                  REMIR</strong>, <strong className="text-ink">hors Qualiopi</strong>{" "}
                  et non finançables.
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-mut">
                  Pass 2 ateliers mêlant un atelier Qualiopi et un atelier
                  bien-être : deux factures vous sont établies, l'une par DULEME
                  AND CIE, l'autre par La belle vie by Fabienne REMIR.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="bg-bord py-14 text-center text-[#f0e5da]">
          <Container>
            <h2 className="mx-auto max-w-[24ch] font-serif text-[clamp(22px,3.4vw,36px)] font-semibold leading-tight">
              Offrez-vous quatre heures qui changent la suite.
            </h2>
            <ButtonLink
              href="/formation/atelier"
              variant="inverse"
              className="mt-7"
            >
              Choisir mon atelier →
            </ButtonLink>
          </Container>
        </section>

        {/* MENTIONS ORGANISME */}
        <section className="border-t border-line py-10">
          <Container>
            <p className="max-w-[80ch] text-[12px] leading-relaxed text-mut">
              Ateliers certifiés Qualiopi portés par SAS DULEME AND CIE -
              Essentio — certification qualité délivrée au titre de la catégorie{" "}
              <strong>ACTIONS DE FORMATION</strong> · certificat n° QUA008274
              (ICPF), valable du 04/03/2025 au 03/03/2028. Déclaration d'activité
              n° 02973615597 — <strong>cet enregistrement ne vaut pas agrément de
              l'État</strong>. Prix HT, TVA non applicable pour le moment. Ateliers
              bien-être portés par La belle vie by Fabienne REMIR (hors Qualiopi).
            </p>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
