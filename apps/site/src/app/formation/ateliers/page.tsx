import type { Metadata } from "next";
import Link from "next/link";
import { Container, Eyebrow, Heading, ButtonLink } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  AteliersInscription,
  type AtelierPublic,
} from "@/components/AteliersInscription";
import { ATELIERS_TRIES, INFOS_COMMUNES } from "@/content/ateliers";

export const metadata: Metadata = {
  title: "Les ateliers de l'entre-deux-fêtes — 22 au 30 décembre 2026",
  description:
    "Édition spéciale fin d'année : dix ateliers de 4 heures, du 22 au 30 décembre 2026 à Palmiste (Le Lamentin). Énergie, prise de parole, IA, Instagram, YouTube, activité complémentaire, libération émotionnelle… 250 € l'atelier, 450 € le pass 2 ateliers.",
  alternates: { canonical: "/formation/ateliers" },
  openGraph: {
    title: "Les ateliers de l'entre-deux-fêtes — DULEME AND CIE",
    description:
      "Neuf ateliers de 4 heures, du 22 au 30 décembre 2026 à Palmiste (Le Lamentin).",
  },
};

// On ne transmet au composant client que les champs PUBLICS (jamais le déroulé
// minuté, réservé au back-office formateur).
const ATELIERS_PUBLICS: AtelierPublic[] = ATELIERS_TRIES.map((a) => ({
  numero: a.numero,
  slug: a.slug,
  titre: a.titre,
  voie: a.voie,
  qualiopi: a.qualiopi,
  organisme: a.organisme,
  accroche: a.accroche,
  description: a.description,
  dateLabel: a.dateLabel,
  horaire: a.horaire,
  inscriptionAvant: a.inscriptionAvant,
  duree: a.duree,
  lieu: a.lieu,
  intervenants: a.intervenants,
  publicVise: a.publicVise,
  prerequis: a.prerequis,
  objectifs: a.objectifs,
  methodes: a.methodes,
  livrable: a.livrable,
  evaluation: a.evaluation,
  tarif: a.tarif,
  option: a.option,
  disclaimer: a.disclaimer,
  partenaire: a.partenaire,
  partenaireLogo: a.partenaireLogo,
  partenaireLogoSombre: a.partenaireLogoSombre,
}));

const ETAPES = [
  {
    n: "1",
    titre: "Vous choisissez",
    texte:
      "Cochez un ou plusieurs ateliers. Pas disponible mais intéressé·e ? Dites-le-nous pour être prévenu·e des prochaines dates.",
  },
  {
    n: "2",
    titre: "On vous rappelle",
    texte:
      "On vous contacte pour confirmer votre place, répondre à vos questions et voir le règlement.",
  },
  {
    n: "3",
    titre: "Vous recevez tout",
    texte:
      "Confirmation, lieu, horaires et, pour les ateliers Qualiopi, votre convocation et les documents.",
  },
  {
    n: "4",
    titre: "Le jour J",
    texte:
      "Quatre heures concrètes, en petit groupe — et vous repartez avec un livrable utilisable tout de suite.",
  },
];

export default function AteliersPage() {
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
            <div className="max-w-[720px] py-16">
              <Eyebrow>Les ateliers de l'entre-deux-fêtes · 22 → 30 décembre · Palmiste</Eyebrow>
              <h1 className="mt-4 font-serif text-[32px] font-semibold leading-[1.08] sm:text-[44px]">
                Un après-midi. Un atelier.<br />Un résultat que vous utilisez
                dès lundi.
              </h1>
              <p className="mt-6 max-w-[56ch] text-[17px] leading-relaxed text-mut">
                Pas une formation de plus qui dort dans un tiroir. Pendant la
                parenthèse de fin d'année, vous faites — pour de vrai, en tout
                petit groupe (12 personnes) à Palmiste — et vous repartez avec le
                livrable en main. Dix ateliers au choix. Les ateliers bien-être sont
                en collaboration avec La belle vie by Fabienne REMIR.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="#choisir">Choisir mes ateliers →</ButtonLink>
              </div>
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-mut">
                <span>
                  <strong className="text-ink">250 €</strong> l'atelier ·{" "}
                  <strong className="text-ink">450 €</strong> le pass 2 ·{" "}
                  <strong className="text-ink">+70 €</strong> le suivi appli
                </span>
                <span>✓ Débutant·e bienvenu·e — on fait avec vous</span>
                <span>✓ 6 ateliers certifiés Qualiopi</span>
              </div>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-bord/30 bg-card px-4 py-2 text-[13px] text-ink">
                <span className="font-bold text-accent" aria-hidden>✓</span>
                <span>
                  <strong>Garantie :</strong> si ça ne change rien pour vous, on
                  vous rembourse en bon d'achat.
                </span>
              </p>
            </div>
          </Container>
        </section>

        {/* PARCOURS CLIENT */}
        <section className="border-b border-line py-14">
          <Container>
            <Eyebrow>Comment ça se passe</Eyebrow>
            <Heading size="md" className="mt-3">
              De votre intérêt à l'atelier, en 4 temps
            </Heading>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ETAPES.map((e) => (
                <div key={e.n} className="rounded-xl border border-line bg-card p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bord font-serif text-[16px] font-semibold text-paper">
                    {e.n}
                  </span>
                  <h3 className="mt-4 font-serif text-[17px] font-semibold text-ink">
                    {e.titre}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-mut">
                    {e.texte}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* CHOIX + INSCRIPTION */}
        <section id="choisir" className="scroll-mt-20 py-14">
          <Container>
            <div className="mx-auto max-w-[880px]">
              <AteliersInscription ateliers={ATELIERS_PUBLICS} />
            </div>
          </Container>
        </section>

        {/* INFOS PRATIQUES — condensées */}
        <section className="border-t border-line bg-paper2 py-14">
          <Container>
            <div className="mx-auto max-w-[880px]">
              <Eyebrow>Bon à savoir</Eyebrow>
              <Heading size="md" className="mt-3">
                Infos pratiques
              </Heading>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-card p-6">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    Lieu, durée, tarif
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-[14px] text-mut">
                    <li>{INFOS_COMMUNES.lieu}</li>
                    <li>{INFOS_COMMUNES.duree} · {INFOS_COMMUNES.effectif}</li>
                    <li>
                      <strong className="text-ink">250 €</strong> l'atelier ·{" "}
                      <strong className="text-ink">450 €</strong> le pass 2
                    </li>
                    <li>{INFOS_COMMUNES.tva}</li>
                  </ul>
                </div>
                <div className="rounded-xl border border-line bg-card p-6">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    Délais d'inscription
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-mut">
                    {INFOS_COMMUNES.delaisAcces}
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-card p-6">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    Accessibilité &amp; handicap
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-mut">
                    {INFOS_COMMUNES.accessibilite}
                  </p>
                  <p className="mt-2 text-[13.5px] text-ink">
                    <strong>Référente handicap :</strong>{" "}
                    {INFOS_COMMUNES.referenteHandicap}
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-card p-6">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    Réclamations
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-mut">
                    {INFOS_COMMUNES.reclamations}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-line bg-card p-6">
                <h3 className="font-serif text-lg font-semibold text-ink">
                  Qualiopi &amp; organismes
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-mut">
                  Six ateliers (prise de parole, tableau de bord, Instagram,
                  YouTube, activité complémentaire, IA en entreprise) sont des{" "}
                  <strong className="text-ink">actions de formation portées par
                  SAS DULEME AND CIE - Essentio</strong>, organisme certifié
                  Qualiopi — positionnement, émargement, évaluation,{" "}
                  <strong className="text-ink">certificat de réalisation</strong>,
                  et financement possible dans certains cas (OPCO, FAF… selon votre
                  statut). Quatre ateliers (énergie, chansons, sommeil de l'enfant,
                  libération émotionnelle) relèvent du bien-être et de la création :
                  ils sont proposés <strong className="text-ink">en collaboration
                  avec La belle vie by Fabienne REMIR</strong>, hors Qualiopi.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* MENTIONS */}
        <section className="border-t border-line py-10">
          <Container>
            <p className="max-w-[80ch] text-[12px] leading-relaxed text-mut">
              Ateliers certifiés Qualiopi portés par SAS DULEME AND CIE - Essentio
              — certification délivrée au titre de la catégorie{" "}
              <strong>ACTIONS DE FORMATION</strong> · certificat n° QUA008274
              (ICPF), valable du 04/03/2025 au 03/03/2028. Déclaration d'activité
              n° 02973615597 — <strong>cet enregistrement ne vaut pas agrément de
              l'État</strong>. Prix HT, TVA non applicable pour le moment. Ateliers
              bien-être portés par La belle vie by Fabienne REMIR (hors Qualiopi).{" "}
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
