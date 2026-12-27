import type { Metadata } from "next";
import { Container, Eyebrow, ButtonLink, Badge } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

// Fiche formation "Masterclass : Fixer ses prix" — formation NON certifiante (hors périmètre Qualiopi).
// Les éléments entre crochets [ ] sont des champs à compléter par DULEME AND CIE.

// TODO: remplacer "#" par l'URL du programme PDF — [programme à jour au format PDF]
const PROGRAMME_PDF = "#";
const INSCRIPTION =
  "mailto:contact@dulemeandcie.com?subject=Masterclass%20Fixer%20ses%20prix%20%E2%80%94%20demande%20d%27informations";

export const metadata: Metadata = {
  title: "Masterclass : Fixer ses prix",
  description:
    "Masterclass courte et pratique en Martinique pour définir des prix justes, comprendre leur impact sur vos revenus et les annoncer avec assurance. Formation non certifiante.",
  alternates: { canonical: "/formation/masterclass-fixer-ses-prix" },
};

const OBJECTIFS = [
  "Identifier les éléments clés pour définir ses prix : coûts, concurrence, valeur perçue par le client.",
  "Comprendre comment ses tarifs influencent ses revenus, sa marge et sa crédibilité.",
  "Présenter et défendre ses prix, et répondre aux objections des clients avec assurance.",
];

const PROGRAMME = [
  {
    t: "Accueil et introduction",
    d: "Présentation du cadre, tour de table des besoins et attentes, importance de la tarification et éléments clés du coût.",
  },
  {
    t: "Comprendre les bases de la tarification",
    d: "Les éléments qui composent un prix, les coûts, la marge. Quiz vrai/faux.",
  },
  {
    t: "Se positionner face à la concurrence",
    d: "Analyser les prix des concurrents et la perception des clients pour définir son positionnement. Quiz vrai/faux.",
  },
  {
    t: "Pratiquer une communication confiante",
    d: "Présenter et défendre son prix. Jeux de rôle.",
  },
  {
    t: "Ajuster et tester ses prix",
    d: "Répondre aux objections et ajuster son positionnement selon les retours du marché. Jeux de rôle.",
  },
];

export default function MasterclassFixerSesPrixPage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden">
          <Container>
            {/* Visuel : [visuel « RS Masterclass Fixer ses prix »] ou une image sobre évoquant la tarification */}
            <div className="max-w-[760px] py-16">
              <Eyebrow>Masterclass · Martinique</Eyebrow>
              <h1 className="mt-4 font-serif text-[32px] font-semibold leading-[1.12] sm:text-[42px]">
                Masterclass : Fixer ses prix
              </h1>
              <p className="mt-4 font-serif text-[19px] italic text-accent">
                Des prix justes, un impact compris, une annonce assurée.
              </p>
              <p className="mt-6 max-w-[56ch] text-[16.5px] leading-relaxed text-mut">
                Une masterclass courte et pratique pour définir des prix justes,
                comprendre leur impact sur vos revenus et les annoncer avec
                assurance.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={INSCRIPTION}>
                  S’inscrire / demander des informations →
                </ButtonLink>
                {/* TODO: lier au programme PDF à jour — [programme à jour au format PDF] */}
                <ButtonLink href={PROGRAMME_PDF} variant="line">
                  Télécharger le programme (PDF)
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
                  Objectifs pédagogiques
                </h2>
                <p className="mt-2 text-[15px] text-mut">
                  À l’issue de la masterclass, le participant sera capable de :
                </p>
                <ul className="mt-4 space-y-4">
                  {OBJECTIFS.map((o, i) => (
                    <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-mut">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" aria-hidden />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">Public visé</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mut">
                  Tout public, en particulier les entrepreneurs, indépendants et
                  porteurs de projet qui veulent améliorer leur stratégie de
                  tarification.
                </p>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">Prérequis</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mut">Aucun.</p>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">Programme</h3>
                <p className="mt-2 text-[14px] text-mut">5 séquences de 30 minutes.</p>
                <ol className="mt-4 space-y-4">
                  {PROGRAMME.map((s, i) => (
                    <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-mut">
                      <span className="font-serif font-semibold text-accent">{i + 1}.</span>
                      <span>
                        <strong className="text-ink">{s.t}</strong> — {s.d}
                      </span>
                    </li>
                  ))}
                </ol>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">
                  Méthodes et moyens pédagogiques
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mut">
                  Méthodes actives et participatives : apports courts projetés,
                  échanges en groupe, quiz, mises en situation et jeux de rôle,
                  retours personnalisés après chaque activité. Salle équipée
                  (tables, écran de projection, ordinateur, paperboard, imprimante
                  pour les supports remis en séance).
                </p>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">Supports remis</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mut">
                  Documents pratiques (modèles de calcul, méthode), ressources
                  complémentaires et exercices pour poursuivre après la formation.
                </p>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">
                  Modalités d’évaluation
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mut">
                  Questionnaire de positionnement avant la formation (connaissances
                  et attentes, pour adapter le contenu) ; quiz et jeux de rôle
                  pendant la formation ; questionnaire de positionnement final et
                  questionnaire de satisfaction à la fin. Une{" "}
                  <strong className="text-ink">attestation de fin de formation</strong>{" "}
                  est remise. Cette formation n’est pas certifiante.
                </p>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">
                  Suivi après la formation
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mut">
                  Un contact reste disponible pour répondre aux questions de mise
                  en œuvre.
                </p>

                <h3 className="mt-10 font-serif text-xl font-semibold text-ink">Formatrice</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mut">
                  <strong className="text-ink">Téféry DULEME</strong> — présidente de
                  DULEME AND CIE – ESSENTIO. [2 lignes sur son parcours et son
                  expérience de l’entrepreneuriat].
                </p>
              </div>

              {/* Encadré pratique */}
              <aside className="h-fit rounded-lg border border-line bg-card p-6 shadow-card">
                <div className="flex flex-wrap gap-2">
                  <Badge tone="accent">Présentiel</Badge>
                  <Badge tone="neutral">Non certifiante</Badge>
                </div>
                <dl className="mt-5 space-y-4 text-[14.5px]">
                  <div>
                    <dt className="text-mut">Durée</dt>
                    <dd className="font-medium text-ink">
                      2 h 30 (demi-journée) · 10 h 15 – 12 h 45
                    </dd>
                  </div>
                  <div>
                    <dt className="text-mut">Groupe</dt>
                    <dd className="font-medium text-ink">
                      Inter-entreprises · jusqu’à 10 participants [effectif minimum : à préciser]
                    </dd>
                  </div>
                  <div>
                    <dt className="text-mut">Lieu</dt>
                    <dd className="font-medium text-ink">
                      En présentiel, en Martinique [lieu de la prochaine session]
                    </dd>
                  </div>
                  <div>
                    <dt className="text-mut">Tarif</dt>
                    <dd className="font-medium text-ink">
                      27,65 € HT (30 € TTC) / participant [tarif 2024, à confirmer]
                    </dd>
                  </div>
                  <div>
                    <dt className="text-mut">Financement</dt>
                    <dd className="font-medium text-ink">
                      [autofinancement, financement employeur, OPCO ou FAF : à préciser]. Pas de CPF (formation non certifiante).
                    </dd>
                  </div>
                  <div>
                    <dt className="text-mut">Accès</dt>
                    <dd className="font-medium text-ink">
                      Inscription par le formulaire du site, par téléphone ou par
                      e-mail, au plus tard 14 jours avant la session.
                    </dd>
                  </div>
                  <div>
                    <dt className="text-mut">Prochaines sessions</dt>
                    <dd className="font-medium text-ink">
                      [dates à venir / session organisée sur demande dès 5 inscrits]
                    </dd>
                  </div>
                </dl>
                <div className="mt-6">
                  <ButtonLink href={INSCRIPTION} className="w-full">
                    S’inscrire / demander des informations →
                  </ButtonLink>
                </div>
                <p className="mt-4 text-[12px] leading-snug text-mut">
                  Formation non certifiante. Une attestation de fin de formation
                  est remise. Prix indiqués HT et TTC.
                </p>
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
                Formation accessible aux personnes en situation de handicap. Nous
                adaptons l’accès et le déroulement de nos formations à chaque
                situation. Contactez notre référente handicap,{" "}
                <strong className="text-ink">Téféry DULEME</strong>, au [téléphone]
                ou à [e-mail].
              </p>
            </div>
          </Container>
        </section>

        {/* MENTIONS */}
        <section className="border-t border-line py-10">
          <Container>
            <p className="max-w-[80ch] text-[12px] leading-relaxed text-mut">
              Masterclass « Fixer ses prix » — <strong>formation non certifiante</strong>.
              Une attestation de fin de formation est remise. Cette action ne
              relève pas du périmètre de la certification Qualiopi de DULEME AND
              CIE. DULEME AND CIE — organisme de formation, déclaration d’activité
              n° 02973615597 enregistrée auprès du préfet de région Martinique —{" "}
              <strong>cet enregistrement ne vaut pas agrément de l’État</strong>.
              Prix indiqués HT et TTC.
            </p>
            <p className="mt-3 text-[12px] text-mut">
              Mise à jour de la fiche&nbsp;: [date du jour de publication].
            </p>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
