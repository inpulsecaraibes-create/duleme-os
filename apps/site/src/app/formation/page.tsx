/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { Container, Eyebrow, Heading, ButtonLink, Stat, Badge } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const MAJ = "26 décembre 2026";

export const metadata: Metadata = {
  title: "Formation des dirigeants — organisme certifié Qualiopi",
  description:
    "DULEME AND CIE, organisme de formation certifié Qualiopi en Martinique. « À l'endroit » : deux jours pour remettre votre entreprise au service de votre vie — vos prix, votre temps, votre place.",
  alternates: { canonical: "/formation" },
  openGraph: {
    title: "Formation des dirigeants — DULEME AND CIE",
    description:
      "Organisme de formation certifié Qualiopi en Martinique. Des formations courtes et concrètes pour dirigeants.",
  },
};

const OBJECTIFS = [
  "Repérer par écrit les incohérences de votre entreprise — prix, offre, positionnement, vie visée — et les classer par ordre de priorité.",
  "Déterminer ce qui s'arrête dans votre entreprise quand vous n'êtes pas là, et décider la première action concrète pour vous en dégager.",
  "Construire votre plan de retrait sur 90 jours, écrit et daté, pour une entreprise qui tourne sans vous dévorer.",
];

export default function FormationPage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden">
          <Container>
            <div className="grid grid-cols-1 items-center gap-11 py-16 md:grid-cols-[1.05fr_0.95fr]">
              <div>
                <Eyebrow>Organisme certifié Qualiopi au titre des actions de formation · Martinique</Eyebrow>
                <h1 className="mt-4 font-serif text-[34px] font-semibold leading-[1.1] sm:text-[44px] md:text-[50px]">
                  Vous avez créé votre entreprise pour avoir une vie. Pas pour
                  qu'elle vous la prenne.
                </h1>
                <p className="mt-8 max-w-[52ch] text-[17px] leading-relaxed text-mut">
                  Des formations courtes et concrètes pour dirigeants, en
                  présentiel, en petits groupes. On dit les choses simplement, on
                  rend concret, et vous repartez avec des outils utilisables dès
                  le lundi.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/formation/candidature">
                    Candidater à « À l'endroit » →
                  </ButtonLink>
                  <ButtonLink href="#a-l-endroit" variant="line">
                    Découvrir la formation
                  </ButtonLink>
                </div>
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-mut">
                  <span>✓ <strong className="text-ink">Attestation de réalisation</strong> remise</span>
                  <span>✓ Présentiel · petits groupes</span>
                  <span>✓ Formations courtes &amp; concrètes</span>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-lg border border-line shadow-lift">
                <img
                  src="/photos/tefery-04.webp"
                  alt="Téféry DULEME, fondatrice et formatrice de DULEME AND CIE"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </Container>
        </section>

        {/* À L'ENDROIT */}
        <section id="a-l-endroit" className="border-t border-line bg-paper2 py-16">
          <Container>
            <div className="max-w-[760px]">
              <Eyebrow>Notre formation phare</Eyebrow>
              <Heading className="mt-3">
                À l'endroit : remettez votre entreprise au service de votre vie.
              </Heading>
              <p className="mt-5 text-[16.5px] leading-relaxed text-mut">
                Votre valeur, votre positionnement, puis vos prix et votre temps.
                Deux jours pour arrêter de courir et décider sur le bon terrain —
                et <strong className="text-ink">fixer enfin des prix qui vous
                paient</strong>.
              </p>
            </div>

            <div className="mt-10 grid gap-10 md:grid-cols-[1.3fr_0.7fr]">
              <div>
                <h3 className="font-serif text-xl font-semibold text-ink">À la fin, vous êtes capable de :</h3>
                <ul className="mt-4 space-y-4">
                  {OBJECTIFS.map((o, i) => (
                    <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-mut">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" aria-hidden />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">Comment ça se passe</h3>
                <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-mut">
                  <p>
                    <strong className="text-ink">Jour 1</strong> — des exercices
                    concrets sur votre propre entreprise, pas de théorie. Vous
                    repartez avec la liste de vos incohérences et une première
                    décision à appliquer.
                  </p>
                  <p>
                    <strong className="text-ink">Entre les deux jours</strong>{" "}
                    — vous appliquez votre décision dans votre entreprise.
                  </p>
                  <p>
                    <strong className="text-ink">Jour 2</strong> — retour sur ce
                    qui a bougé, puis construction de votre plan de retrait sur 90
                    jours.
                  </p>
                  <p className="text-ink">
                    Vous repartez avec : la liste de vos incohérences et votre
                    plan de retrait sur 90 jours.
                  </p>
                </div>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">Prérequis</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mut">
                  Diriger une entreprise en activité, et venir avec vos prix
                  actuels.
                </p>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">Évaluation</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mut">
                  La liste de vos incohérences (jour 1) et votre plan de retrait
                  sur 90 jours (jour 2), rendus par écrit, ainsi que votre score
                  « Ma boîte est à l'endroit à&nbsp;…&nbsp;% » en début et en fin
                  de parcours. Une <strong className="text-ink">attestation de
                  réalisation</strong> vous est remise.
                </p>

                <p className="mt-8 rounded-lg border border-line bg-card p-4 text-[14px] text-mut">
                  Pas encore prêt·e pour deux jours ? Une{" "}
                  <strong className="text-ink">matinée « À l'endroit »</strong>{" "}
                  (une demi-journée) existe pour poser les bases.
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
                    <dd className="font-medium text-ink">2 jours</dd>
                  </div>
                  <div>
                    <dt className="text-mut">Tarif</dt>
                    <dd className="font-medium text-ink">2 566 € HT / participant·e</dd>
                  </div>
                  <div>
                    <dt className="text-mut">Groupe</dt>
                    <dd className="font-medium text-ink">8 à 10 places</dd>
                  </div>
                  <div>
                    <dt className="text-mut">Prochaine session</dt>
                    <dd className="font-medium text-ink">22 février et 15 mars 2027</dd>
                  </div>
                  <div>
                    <dt className="text-mut">Délai d'accès</dt>
                    <dd className="font-medium text-ink">jusqu'à 15 jours avant le démarrage</dd>
                  </div>
                </dl>
                <div className="mt-6 flex flex-col gap-3">
                  <ButtonLink href="/formation/candidature" className="w-full">
                    Candidater →
                  </ButtonLink>
                  <Link
                    href="/formation/positionnement"
                    className="text-center text-[13px] text-mut underline underline-offset-2 hover:text-accent"
                  >
                    Déjà inscrit·e ? Questionnaire de positionnement
                  </Link>
                </div>
                <p className="mt-4 text-[12px] leading-snug text-mut">
                  Prix HT — TVA non applicable pour le moment. Financement
                  possible dans certains cas (selon votre statut et votre
                  organisme : OPCO, FAF…). Demandez-nous, on regarde ensemble.
                </p>
              </aside>
            </div>
          </Container>
        </section>

        {/* RÉSULTATS */}
        <section id="resultats" className="border-t border-line py-16">
          <Container>
            <Eyebrow>Résultats &amp; satisfaction</Eyebrow>
            <Heading size="md" className="mt-3">Nos premiers résultats</Heading>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <Stat
                value="100%"
                label="de satisfaction — 2 répondant·e·s sur 4 participant·e·s"
              />
              <Stat
                value="100%"
                label="recommandent la formation — 2 répondant·e·s sur 4 participant·e·s"
              />
            </div>
            <p className="mt-6 max-w-[70ch] text-[13px] leading-relaxed text-mut">
              Formation « Neurosciences de la récupération », session 2025 ·
              4 participant·e·s, 2 réponses au questionnaire. Résultats
              déclaratifs, assumés sur un petit effectif. Nous publierons des
              indicateurs consolidés à mesure des sessions.
            </p>

            {/* Masterclass « Fixer ses prix » — résultats de la session 2024 (déclaratifs, non nominatifs). */}
            <div className="mt-12 border-t border-line pt-10">
              <h3 className="font-serif text-xl font-semibold text-ink">
                Masterclass « Fixer ses prix » — session du 29 novembre 2024,
                Martinique
              </h3>
              <div className="mt-5 overflow-hidden rounded-lg border border-line">
                <table className="w-full text-[14px]">
                  <tbody className="divide-y divide-line">
                    {(
                      [
                        ["Participants", "5"],
                        ["Taux de réponse au questionnaire de fin", "100 % (5 sur 5)"],
                        ["Recommanderaient la formation", "100 % (5 sur 5, « Oui, absolument »)"],
                        ["Contenu jugé « très utile »", "100 % (5 sur 5)"],
                        ["Aidés à mieux comprendre leurs prix", "100 % (5 sur 5, « Oui, totalement »)"],
                        ["Plus à l’aise pour annoncer leurs prix", "3 « très à l’aise », 2 « un peu plus à l’aise »"],
                        [
                          "Atteinte des objectifs (auto-évaluation)",
                          "4 participants sur 5 déclarent comprendre parfaitement comment fixer un prix juste ; 4 sur 5 savent calculer leurs coûts et leur marge sans difficulté, le 5e avec un peu d’aide. Avant la formation, 3 sur 5 ne connaissaient aucune technique de fixation des prix.",
                        ],
                        ["Taux de satisfaction global", "[Taux de satisfaction global : x %, si vous retenez la grille d’évaluation sur 4]"],
                        ["Taux de réclamation", "[0 %]"],
                      ] as [string, string][]
                    ).map(([k, v]) => (
                      <tr key={k} className="align-top">
                        <th
                          scope="row"
                          className="w-[40%] bg-paper2 px-4 py-3 text-left font-medium text-ink"
                        >
                          {k}
                        </th>
                        <td className="px-4 py-3 text-mut">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 max-w-[75ch] text-[13px] leading-relaxed text-mut">
                Résultats déclaratifs issus des questionnaires de positionnement
                (début et fin) et du questionnaire de fin de formation remplis par
                les participants. Petit effectif&nbsp;: 5 participants.
              </p>
            </div>
          </Container>
        </section>

        {/* ACCESSIBILITÉ */}
        <section id="accessibilite" className="border-t border-line bg-paper2 py-16">
          <Container>
            <div className="max-w-[760px]">
              <Eyebrow>Accessibilité &amp; handicap</Eyebrow>
              <Heading size="md" className="mt-3">Un accueil adapté</Heading>
              <p className="mt-4 text-[15px] leading-relaxed text-mut">
                Nos formations sont ouvertes aux personnes en situation de
                handicap. Dès l'inscription, nous étudions chaque situation pour
                adapter l'accueil, les supports et le rythme, et nous pouvons
                orienter vers les ressources spécialisées (Agefiph, Cap emploi,
                MDPH).
              </p>
              <p className="mt-4 text-[15px] text-ink">
                <strong>Référente handicap :</strong> Téféry DULEME —{" "}
                <a href="mailto:contact@dulemeandcie.com" className="underline hover:text-accent">
                  contact@dulemeandcie.com
                </a>{" "}
                · 0696 00 46 75.
              </p>
            </div>
          </Container>
        </section>

        {/* RÉCLAMATIONS */}
        <section id="reclamations" className="border-t border-line py-16">
          <Container>
            <div className="max-w-[760px]">
              <Eyebrow>Réclamations &amp; satisfaction</Eyebrow>
              <Heading size="md" className="mt-3">Une difficulté ? Nous la traitons.</Heading>
              <p className="mt-4 text-[15px] leading-relaxed text-mut">
                Une question, un désaccord, une insatisfaction avant, pendant ou
                après la formation : écrivez-nous à{" "}
                <a href="mailto:contact@dulemeandcie.com" className="underline hover:text-accent">
                  contact@dulemeandcie.com
                </a>{" "}
                ou appelez le 0696 00 46 75. Nous accusons réception et vous
                répondons <strong className="text-ink">sous 15 jours</strong>. Vos
                retours nourrissent aussi notre démarche qualité.
              </p>
            </div>
          </Container>
        </section>

        {/* CATALOGUE SOBRE */}
        <section id="catalogue" className="border-t border-line bg-paper2 py-16">
          <Container>
            <Eyebrow>Autres formations</Eyebrow>
            <Heading size="md" className="mt-3">Le reste du catalogue</Heading>
            <p className="mt-4 max-w-[70ch] text-[15px] leading-relaxed text-mut">
              En dehors de « À l'endroit », nous proposons d'autres formats, sur
              demande :
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-lg border border-line bg-card p-6">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    L’année du bon pied
                  </h3>
                  <Badge tone="accent">Tarif de lancement</Badge>
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-mut">
                  Une matinée pour faire le point sur ta boîte, choisir tes
                  priorités de l’année et repartir avec un plan écrit. RDV
                  individuel d’1h30 inclus.
                </p>
                <Link
                  href="/formation/annee-du-bon-pied"
                  className="mt-4 inline-block border-b border-brass pb-0.5 text-[13px] font-medium text-ink hover:text-accent"
                >
                  Voir la formation →
                </Link>
              </div>
              <div className="rounded-lg border border-line bg-card p-6">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    Neurosciences de la récupération
                  </h3>
                  <Badge tone="accent">1 journée</Badge>
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-mut">
                  Sortir du mode survie et maîtriser son leadership. Une journée
                  animée par la Dr Méyi DULEME, docteure en neurosciences.
                </p>
                <Link
                  href="/formation/neurosciences"
                  className="mt-4 inline-block border-b border-brass pb-0.5 text-[13px] font-medium text-ink hover:text-accent"
                >
                  Voir la formation →
                </Link>
              </div>
              <div className="rounded-lg border border-line bg-card p-6">
                <h3 className="font-serif text-lg font-semibold text-ink">
                  Ateliers courts (4 h)
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-mut">
                  Des ateliers courts et concrets de 4 h à Palmiste, pour avancer
                  sur un sujet précis. Prochaines dates sur demande.
                </p>
                <Link
                  href="/formation/ateliers"
                  className="mt-4 inline-block border-b border-brass pb-0.5 text-[13px] font-medium text-ink hover:text-accent"
                >
                  Voir les ateliers →
                </Link>
              </div>
              <div className="rounded-lg border border-line bg-card p-6">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    Masterclass : Fixer ses prix
                  </h3>
                  <Badge tone="neutral">Non certifiante</Badge>
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-mut">
                  Une masterclass courte (2 h 30) pour définir des prix justes,
                  comprendre leur impact sur vos revenus et les annoncer avec
                  assurance.
                </p>
                <Link
                  href="/formation/masterclass-fixer-ses-prix"
                  className="mt-4 inline-block border-b border-brass pb-0.5 text-[13px] font-medium text-ink hover:text-accent"
                >
                  Voir la formation →
                </Link>
              </div>
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="bg-bord py-16 text-center text-[#f0e5da]">
          <Container>
            <h2 className="mx-auto max-w-[24ch] font-serif text-[clamp(24px,3.6vw,40px)] font-semibold leading-tight">
              Et si vous remettiez votre entreprise à l'endroit ?
            </h2>
            <p className="mx-auto mt-4 max-w-[48ch] text-[#d8c6bb]">
              Deux jours, un petit groupe, et un plan écrit pour la suite.
            </p>
            <ButtonLink href="/formation/candidature" variant="inverse" className="mt-7">
              Déposer ma candidature →
            </ButtonLink>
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
              agrément de l'État</strong>. Prix indiqués HT. Voir nos{" "}
              <Link href="/legal/cgv" className="underline hover:text-accent">
                conditions générales
              </Link>{" "}
              et notre{" "}
              <Link href="/legal/reglement-interieur" className="underline hover:text-accent">
                règlement intérieur
              </Link>
              .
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
