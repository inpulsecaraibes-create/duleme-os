/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Container, Eyebrow, Heading, ButtonLink, Badge } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QualiopiBadge } from "@/components/QualiopiBadge";

const MAJ = "24 décembre 2026";

// Formulaire d'analyse des besoins (Microsoft Forms) pour la demande de formation Neuroscience.
const FORM_NEURO =
  "https://forms.cloud.microsoft/pages/responsepage.aspx?id=_4MxpoSr_EyMHQ42fLSMOOq1E86e_ORPhEt-73sfSjBUNkpLNVBXVkE0VUxKRk8wMTNFUzNOUk85OC4u&route=shorturl";

export const metadata: Metadata = {
  title: "Neurosciences de la récupération — formation certifiée Qualiopi",
  description:
    "Formation dirigeants certifiée Qualiopi (DULEME AND CIE, Martinique). Une journée pour sortir du mode survie, réguler son stress et préserver son énergie, animée par la Dr Méyi DULEME, docteure en neurosciences.",
  alternates: { canonical: "/formation/neurosciences" },
};

const COMPETENCES = [
  "Appliquer un protocole personnalisé de régulation du stress face à une situation professionnelle sous pression.",
  "Identifier ses principales sources de perte d'énergie (« vampires énergétiques ») et sélectionner des micro-rituels de récupération adaptés à son quotidien.",
  "Planifier une semaine de travail en tenant compte de ses rythmes d'attention et de récupération, pour hiérarchiser les priorités et préserver son énergie.",
];

export default function NeurosciencesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden">
          <Container>
            <div className="max-w-[760px] py-16">
              <Eyebrow>Formation certifiée Qualiopi · Martinique</Eyebrow>
              <h1 className="mt-4 font-serif text-[32px] font-semibold leading-[1.12] sm:text-[42px]">
                Neurosciences de la récupération
              </h1>
              <p className="mt-4 font-serif text-[19px] italic text-accent">
                Sortir du mode survie et maîtriser son leadership.
              </p>
              <p className="mt-6 max-w-[56ch] text-[16.5px] leading-relaxed text-mut">
                Une journée pour les dirigeant·es qui tiennent depuis trop
                longtemps en tension. On y apprend à réguler son stress, à
                repérer ce qui vide son énergie et à organiser sa semaine selon
                le fonctionnement réel du cerveau — pour tenir dans la durée.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={FORM_NEURO} target="_blank" rel="noopener noreferrer">
                  Faire une demande →
                </ButtonLink>
              </div>
            </div>
          </Container>
        </section>

        {/* FICHE */}
        <section className="border-t border-line bg-paper2 py-16">
          <Container>
            <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr]">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  Compétences visées
                </h2>
                <p className="mt-2 text-[15px] text-mut">
                  À l'issue de la formation, les participants seront capables de :
                </p>
                <ul className="mt-4 space-y-4">
                  {COMPETENCES.map((c, i) => (
                    <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-mut">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" aria-hidden />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">Public visé</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mut">
                  Dirigeant·es, CEO, directeurs, managers de business unit ou
                  responsables de service, en charge d'équipes et/ou de résultats
                  stratégiques.
                </p>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">Prérequis</h3>
                <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-mut">
                  <li>Occuper un poste de direction depuis 2 ans minimum.</li>
                  <li>Être en responsabilité d'équipe et/ou de résultats stratégiques.</li>
                  <li>Aucun prérequis technique ou académique.</li>
                </ul>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">Méthodes pédagogiques</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mut">
                  Présentiel uniquement. Exercices corporels et biofeedback,
                  protocole de régulation personnalisé testé pendant la
                  formation, construction d'un plan d'action individuel.
                </p>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">Évaluation</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mut">
                  Mises en situation, autodiagnostic, plan d'action à 30 jours, et
                  test de positionnement en entrée et en sortie pour mesurer la
                  progression. Une{" "}
                  <strong className="text-ink">attestation de fin de formation</strong>{" "}
                  est remise à chaque participant.
                </p>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">Suivi</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mut">
                  Session de consolidation à J+30 (à distance), système de binôme
                  et point hebdomadaire proposés pendant la formation.
                </p>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">Intervenante</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mut">
                  <strong className="text-ink">Dr Méyi DULEME</strong> — docteure en
                  neurosciences comportementales et computationnelles, thérapeute
                  en gestion des émotions, ingénieur data scientist, experte en
                  prévention du burn-out dirigeant. Coordination : Téféry DULEME.
                </p>
              </div>

              {/* Encadré pratique */}
              <aside className="h-fit rounded-lg border border-line bg-card p-6 shadow-card">
                <div className="flex flex-wrap gap-2">
                  <Badge tone="accent">Présentiel</Badge>
                  <Badge tone="neutral">Le Lamentin</Badge>
                </div>
                <dl className="mt-5 space-y-4 text-[14.5px]">
                  <div>
                    <dt className="text-mut">Durée</dt>
                    <dd className="font-medium text-ink">1 journée · 7h30 (9h30–17h)</dd>
                  </div>
                  <div>
                    <dt className="text-mut">Groupe</dt>
                    <dd className="font-medium text-ink">3 à 15 participant·e·s</dd>
                  </div>
                  <div>
                    <dt className="text-mut">Lieu</dt>
                    <dd className="font-medium text-ink">Palmiste, Le Lamentin</dd>
                  </div>
                  <div>
                    <dt className="text-mut">Tarif</dt>
                    <dd className="font-medium text-ink">
                      7 000 € HT intra-entreprise (jusqu'à 15 participants)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-mut">Option</dt>
                    <dd className="font-medium text-ink">Coaching individuel dirigeant : +1 500 € HT</dd>
                  </div>
                  <div>
                    <dt className="text-mut">Délai d'accès</dt>
                    <dd className="font-medium text-ink">Contact préalable recommandé</dd>
                  </div>
                </dl>
                <div className="mt-6">
                  <ButtonLink
                    href={FORM_NEURO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    Faire une demande →
                  </ButtonLink>
                </div>
                <p className="mt-4 text-[12px] leading-snug text-mut">
                  Prix HT. Éligible OPCO et plan de développement des compétences ;
                  prise en charge CPF selon conditions ; facilités de paiement
                  possibles.
                </p>
                <div className="mt-6">
                  <QualiopiBadge className="w-full" />
                </div>
              </aside>
            </div>
          </Container>
        </section>

        {/* ACCESSIBILITÉ */}
        <section className="border-t border-line py-14">
          <Container>
            <div className="max-w-[760px]">
              <Eyebrow>Accessibilité &amp; handicap</Eyebrow>
              <p className="mt-4 text-[15px] leading-relaxed text-mut">
                Formation ouverte aux personnes en situation de handicap. Dès
                l'inscription, nous étudions chaque situation pour adapter
                l'accueil et le rythme.{" "}
                <strong className="text-ink">Référente handicap :</strong> Téféry
                DULEME —{" "}
                <a href="mailto:contact@dulemeandcie.com" className="underline hover:text-accent">
                  contact@dulemeandcie.com
                </a>{" "}
                · 0696 00 46 75.
              </p>
            </div>
          </Container>
        </section>

        {/* MENTIONS ORGANISME */}
        <section className="border-t border-line py-10">
          <Container>
            <p className="max-w-[80ch] text-[12px] leading-relaxed text-mut">
              DULEME AND CIE — organisme de formation. Certification qualité
              délivrée au titre de la catégorie <strong>ACTIONS DE FORMATION</strong> ·
              certificat n° QUA008274 (ICPF), valable du 04/03/2025 au 03/03/2028.
              Déclaration d'activité n° 02973615597 enregistrée auprès du préfet
              de région Martinique — <strong>cet enregistrement ne vaut pas
              agrément de l'État</strong>. Prix indiqués HT.
            </p>
            <p className="mt-3 text-[12px] text-mut">
              Dernière mise à jour du site&nbsp;: {MAJ}.
            </p>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
