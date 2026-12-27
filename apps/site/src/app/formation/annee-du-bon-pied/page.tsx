import type { Metadata } from "next";
import { Container, Eyebrow, ButtonLink } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

/*
 * Page de vente « L'année du bon pied » — formation Qualiopi (action de formation, non certifiante).
 * Marque évergreen : l'édition de l'année est pilotée par CONFIG (YEAR_LABEL + dates).
 * L'intitulé exact de la convention (« 2027 du bon pied ») reste visible pour la cohérence Qualiopi.
 * Écarts documentés : le vrai formulaire /inscription + base + e-mails + page /merci + tests
 * automatiques sont prévus en janvier (outil de gestion). Ici « Je m'inscris » pointe
 * provisoirement vers le formulaire Google de candidature.
 */

// ——— CONFIGURATION (modifiable sans toucher au reste) ———
const CONFIG = {
  BRAND: "L'année du bon pied",
  YEAR_LABEL: "2027",
  SESSION_LABEL_CONVENTION: "2027 du bon pied", // intitulé exact de la convention de l'édition
  SESSION_DATE_LABEL: "Mardi 29 décembre 2026, de 10h00 à 13h00",
  SESSION_SHORT_DATE: "29 décembre",
  SESSION_END_ISO: "2026-12-29T13:00:00-04:00", // Martinique (UTC-4) — bascule auto si passée
  REGISTRATION_OPEN: true,
  REGISTRATION_DEADLINE_LABEL: "lundi 28 décembre 2026",
  NEXT_SESSION_LABEL: "15 décembre 2027",
  NEXT_SESSION_PRICE: 1140,
  PRICE_LAUNCH: 150,
  PRICE_NORMAL: 1140,
  LAUNCH_END_LABEL: "la session du 29 décembre 2026",
  MAX_PARTICIPANTS: 10,
  MIN_PARTICIPANTS: 3,
  SHOW_QUALIOPI_LOGO: false,
  RESULTS_PUBLISHED: false,
};

const Y = CONFIG.YEAR_LABEL;

// Formulaire d'inscription provisoire (Google Forms). À remplacer par /inscription en janvier.
const INSCRIPTION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdXYz5dk1ZB0jbQixm4zpFQDdfmIzaT-aD6TCr4hax9vKeHPw/viewform";
const PREVENIR_URL =
  "mailto:contact@dulemeandcie.com?subject=%C3%8Atre%20pr%C3%A9venu(e)%20de%20la%20prochaine%20session%20de%20L%27ann%C3%A9e%20du%20bon%20pied";
const RHF_URL = "https://www.agefiph.fr/services/ressource-handicap-formation";

const QUALIOPI_MENTION =
  "Organisme certifié Qualiopi. La certification qualité a été délivrée au titre de la catégorie d'action suivante : actions de formation.";

export const metadata: Metadata = {
  title: {
    absolute: "L'année du bon pied : formation courte pour dirigeants en Martinique",
  },
  description:
    "Une matinée pour faire le point sur ton entreprise, choisir tes priorités de l'année et repartir avec un plan écrit. 3 h + rendez-vous d'1h30 inclus, au Lamentin.",
  alternates: { canonical: "/formation/annee-du-bon-pied" },
  openGraph: {
    title: "L'année du bon pied : formation courte pour dirigeants en Martinique",
    description:
      "Une matinée pour faire le point sur ton entreprise, choisir tes priorités de l'année et repartir avec un plan écrit. 3 h + rendez-vous d'1h30 inclus.",
    url: "/formation/annee-du-bon-pied",
    type: "website",
  },
};

const REPARS = [
  "Un état des lieux écrit de ton entreprise, avec un score de départ.",
  `Tes priorités ${Y}, choisies et classées.`,
  "Un premier point à structurer, avec une date.",
  `Ta fiche ${Y} complétée.`,
  "Un rendez-vous individuel d'1h30 avec la formatrice, inclus dans le prix.",
  "Un certificat de réalisation.",
];

const DEROULE = [
  "10h00 : accueil et score de départ.",
  "10h15 : tu fais le point sur ce qui marche et sur ce qui pèse.",
  `10h55 : tu choisis tes priorités ${Y}.`,
  "11h45 : tu identifies ton premier point à structurer, avec une date.",
  `12h20 : tu finalises ta fiche ${Y}.`,
  "12h45 : score de fin, évaluation, questionnaire de satisfaction.",
];

const POUR = [
  "Tu diriges une entreprise immatriculée (tu as un SIREN).",
  "Tu veux décider et passer à l'action.",
  "Tu acceptes de travailler sur tes vrais chiffres.",
];
const PAS_POUR = [
  "Tu cherches un diplôme ou un titre (la formation n'est pas certifiante).",
  "Tu veux écouter un cours sans rien écrire.",
  "Ton entreprise n'est pas encore immatriculée.",
  "Tu cherches une formation financée par le CPF (elle ne l'est pas).",
];

const QUESTIONS = [
  {
    q: "Je n'ai pas le temps.",
    a: "Ça tient en une matinée de 3 heures, puis 1h30 de rendez-vous. Ce temps sert à décider par quoi commencer.",
  },
  {
    q: "Quelle différence avec un coach ?",
    a: "C'est une formation courte, en petit groupe, avec un plan écrit et une évaluation. Elle ne remplace pas un accompagnement long. Elle te donne un point de départ clair et un rendez-vous pour l'ajuster.",
  },
  {
    q: "150 €, c'est quoi le piège ?",
    a: "Il n'y en a pas. Le prix est net de taxe. Le rendez-vous individuel est compris. Pas d'abonnement, pas de frais cachés. Tu décides librement si tu veux aller plus loin après.",
  },
];

const INFOS: { t: string; d: React.ReactNode }[] = [
  {
    t: "Intitulé",
    d: `${CONFIG.BRAND} — édition ${Y} (« ${CONFIG.SESSION_LABEL_CONVENTION} »). Formation non certifiante (elle ne conduit ni à un titre ni à un diplôme).`,
  },
  {
    t: "Objectifs",
    d: `À l'issue, tu es capable (1) d'établir par écrit un état des lieux de ton entreprise avec un score de départ ; (2) de choisir et hiérarchiser tes priorités ${Y} ; (3) d'identifier un premier point à structurer et de lui fixer une date.`,
  },
  {
    t: "Public et prérequis",
    d: "Dirigeants et entrepreneurs dont l'entreprise est immatriculée (SIREN). Prérequis : aucun. Viens avec tes chiffres récents.",
  },
  {
    t: "Durée",
    d: "3 heures de formation, plus 1h30 de rendez-vous individuel.",
  },
  {
    t: "Dates et lieu",
    d: `Prochaine session : ${CONFIG.SESSION_DATE_LABEL} (tarif de lancement). Session suivante : ${CONFIG.NEXT_SESSION_LABEL} (${CONFIG.NEXT_SESSION_PRICE.toLocaleString("fr-FR")} € net de taxe). Lieu : Clos de Palmiste, 97232 Le Lamentin. Présentiel, ${CONFIG.MIN_PARTICIPANTS} à ${CONFIG.MAX_PARTICIPANTS} participants.`,
  },
  {
    t: "Modalités et délai d'accès",
    d: `Inscription par formulaire en ligne, après un court échange sur ton besoin. Inscription possible jusqu'au ${CONFIG.REGISTRATION_DEADLINE_LABEL}. Réponse le jour même ou le lendemain.`,
  },
  {
    t: "Tarif",
    d: "150 € net de taxe, tarif de lancement ; 1 140 € net de taxe ensuite (exonération de TVA, article 261-4-4° a du CGI). Financement par tes fonds propres (virement ou espèces). Non finançable par le CPF.",
  },
  {
    t: "Méthodes",
    d: `Exercices en mouvement sur ta propre entreprise, échanges en petit groupe, retours de la formatrice, fiche ${Y} imprimée.`,
  },
  {
    t: "Évaluation",
    d: `Questionnaire de positionnement avant, score de départ et de fin, fiche ${Y}, questionnaire de satisfaction, questionnaire de suivi à 30 jours, certificat de réalisation.`,
  },
  {
    t: "Accessibilité",
    d: (
      <>
        Référente handicap Téféry DULEME, contact@dulemeandcie.com, 0696 00 46
        75. Tout besoin d'aménagement est étudié avant la session. Un appui est
        aussi possible via la{" "}
        <a
          href={RHF_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-brass text-ink hover:text-accent"
        >
          Ressource Handicap Formation (RHF) de l'Agefiph
        </a>
        .
      </>
    ),
  },
  {
    t: "Résultats",
    d: "Formation nouvelle. Première session le 29 décembre 2026. Les résultats seront publiés après la session. Ils comprendront : le taux de satisfaction (moyenne des notes sur 5 des questionnaires reçus, avec le nombre de réponses), le taux de réalisation (heures réalisées sur heures prévues), le nombre de stagiaires formés, le taux d'abandon et le taux de retour des questionnaires.",
  },
  {
    t: "Formatrice",
    d: "Téféry DULEME, présidente de DULEME AND CIE (entrepreneuriat, stratégie, intelligence artificielle).",
  },
  { t: "Certification", d: QUALIOPI_MENTION },
];

export default function AnneeDuBonPiedPage() {
  const sessionPassed = Date.now() >= new Date(CONFIG.SESSION_END_ISO).getTime();
  const registrationOpen = CONFIG.REGISTRATION_OPEN && !sessionPassed;

  const ctaLabel = registrationOpen
    ? "Je m'inscris"
    : "Être prévenu(e) de la prochaine session";
  const ctaHref = registrationOpen ? INSCRIPTION_URL : PREVENIR_URL;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: CONFIG.BRAND,
    description:
      "Formation courte pour dirigeants : faire le point sur son entreprise, choisir ses priorités de l'année et repartir avec un plan écrit. Rendez-vous individuel d'1h30 inclus.",
    provider: {
      "@type": "Organization",
      name: "DULEME AND CIE",
      url: "https://dulemeandcie.com",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      name: `${CONFIG.BRAND} — édition ${Y}`,
      courseMode: "Onsite",
      startDate: "2026-12-29T10:00:00-04:00",
      endDate: CONFIG.SESSION_END_ISO,
      location: {
        "@type": "Place",
        name: "Clos de Palmiste",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Le Lamentin",
          postalCode: "97232",
          addressCountry: "FR",
        },
      },
      offers: {
        "@type": "Offer",
        price: String(CONFIG.PRICE_LAUNCH),
        priceCurrency: "EUR",
        availability: registrationOpen
          ? "https://schema.org/InStock"
          : "https://schema.org/SoldOut",
        url: "https://dulemeandcie.com/formation/annee-du-bon-pied",
      },
    },
  };

  return (
    <>
      <SiteHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="pb-24 md:pb-0">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <Container>
            <div className="max-w-[780px] py-16">
              <Eyebrow>{CONFIG.BRAND} · Formation pour dirigeants · Martinique</Eyebrow>
              <h1 className="mt-4 font-serif text-[32px] font-semibold leading-[1.1] sm:text-[46px]">
                En janvier, ton entreprise doit travailler pour toi. Pas
                l’inverse.
              </h1>
              <p className="mt-6 max-w-[60ch] text-[16.5px] leading-relaxed text-mut">
                {registrationOpen
                  ? `Le ${CONFIG.SESSION_SHORT_DATE}, on pose les bases. `
                  : ""}
                Une matinée en petit groupe à Le Lamentin pour faire le point sur
                ton entreprise, choisir tes priorités {Y} et repartir avec un
                plan écrit. Rendez-vous individuel d’1h30 inclus.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink href={ctaHref}>{ctaLabel} →</ButtonLink>
                <a
                  href="#informations-pratiques"
                  className="text-[14px] font-medium text-mut underline decoration-brass underline-offset-4 hover:text-ink"
                >
                  Voir les informations pratiques
                </a>
              </div>
            </div>
          </Container>
        </section>

        {/* LE PROBLÈME */}
        <Section bg>
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Tu finis l’année dans le flou ?
          </h2>
          <div className="mt-4 space-y-2 text-[16px] leading-relaxed text-mut">
            <p>Tu travailles beaucoup. Mais tu ne sais plus par quoi commencer.</p>
            <p>Tu veux tout faire. Alors tu te disperses.</p>
            <p>Les bonnes décisions attendent. Janvier arrive, et rien n’est posé.</p>
          </div>
        </Section>

        {/* CE QUE ÇA CHANGE */}
        <Section>
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Ce que cette matinée change
          </h2>
          <div className="mt-4 space-y-2 text-[16px] leading-relaxed text-mut">
            <p>
              Tu prends 3 heures pour toi et ton entreprise. Pas pour écouter de
              la théorie.
            </p>
            <p>Tu fais le point. Tu choisis. Tu fixes une date.</p>
            <p>
              Tu repars avec un plan écrit que tu peux suivre dès la semaine
              suivante.
            </p>
            <p>
              Tu ne passes pas des semaines à y réfléchir seul(e) : on le fait
              ensemble, en 3 heures.
            </p>
          </div>
        </Section>

        {/* DES BASES */}
        <Section bg>
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Pas juste un plan : des bases
          </h2>
          <div className="mt-4 space-y-2 text-[16px] leading-relaxed text-mut">
            <p>
              Un plan, ça se range dans un tiroir. Des bases, ça se construit
              dessus.
            </p>
            <p>
              Ce que tu poses ici, ce sont des bases pour construire une
              entreprise qui te laisse plus de liberté.
            </p>
            <p>
              Tu sais où tu en es. Tu sais ce qui compte pour {Y}. Tu sais par
              quoi commencer, et quand.
            </p>
            <p>
              Nous ne promettons pas de résultat chiffré. La suite dépend de ce
              que tu en fais. Tu repars avec de quoi avancer.
            </p>
          </div>
        </Section>

        {/* CE QUE TU REPARS AVEC */}
        <Section>
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Ce que tu repars avec
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {REPARS.map((r, i) => (
              <li
                key={i}
                className="flex gap-3 rounded-lg border border-line bg-card p-4 text-[15px] leading-relaxed text-mut"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" aria-hidden />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* COMMENT SE PASSE LA MATINÉE */}
        <Section bg>
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Comment se passe la matinée
          </h2>
          <p className="mt-3 text-[15px] text-mut">
            Pas de cours. Tu travailles sur ta propre entreprise, avec tes vrais
            chiffres.
          </p>
          <ul className="mt-5 space-y-2">
            {DEROULE.map((d, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-mut">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" aria-hidden />
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[15px] leading-relaxed text-mut">
            Exercices en mouvement, échanges en petit groupe ({CONFIG.MIN_PARTICIPANTS}{" "}
            à {CONFIG.MAX_PARTICIPANTS} personnes), retours de la formatrice.
          </p>
        </Section>

        {/* POUR QUI */}
        <Section>
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Pour qui c’est, pour qui ce n’est pas
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="rounded-lg border border-line bg-card p-5">
              <h3 className="font-serif text-lg font-semibold text-ink">
                C’est pour toi si
              </h3>
              <ul className="mt-3 space-y-2">
                {POUR.map((p, i) => (
                  <li key={i} className="flex gap-2 text-[14.5px] leading-relaxed text-mut">
                    <span className="text-accent">✓</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-line bg-card p-5">
              <h3 className="font-serif text-lg font-semibold text-ink">
                Ce n’est pas pour toi si
              </h3>
              <ul className="mt-3 space-y-2">
                {PAS_POUR.map((p, i) => (
                  <li key={i} className="flex gap-2 text-[14.5px] leading-relaxed text-mut">
                    <span className="text-mut">·</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* L'OFFRE */}
        <Section bg>
          <h2 className="font-serif text-2xl font-semibold text-ink">L’offre</h2>
          <p className="mt-4 text-[17px] font-medium text-ink">
            Tarif de lancement :{" "}
            <span className="text-accent">{CONFIG.PRICE_LAUNCH} € net de taxe</span>. Ensuite
            : {CONFIG.PRICE_NORMAL.toLocaleString("fr-FR")} € net de taxe.
          </p>
          {CONFIG.LAUNCH_END_LABEL ? (
            <p className="mt-1 text-[14px] text-mut">
              Le tarif de lancement s’applique à {CONFIG.LAUNCH_END_LABEL}.
            </p>
          ) : null}
          <p className="mt-4 text-[15px] text-mut">
            Maximum {CONFIG.MAX_PARTICIPANTS} participants.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-mut">
            <strong className="text-ink">Inclus :</strong> la matinée de 3 heures
            en petit groupe ; ta fiche {Y} imprimée ; un rendez-vous individuel
            d’1h30 avec la formatrice ; le certificat de réalisation ; le
            questionnaire de suivi à 30 jours.
          </p>
          <div className="mt-5 rounded-lg border border-brass/40 bg-brass/5 p-4 text-[14.5px] leading-relaxed text-ink">
            <strong>Notre garantie :</strong> si ta fiche {Y} n’est pas remplie à
            la fin de la matinée, la formatrice te reçoit 1 heure de plus.
          </div>
        </Section>

        {/* QUESTIONS */}
        <Section>
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Tes questions
          </h2>
          <div className="mt-6 space-y-5">
            {QUESTIONS.map((item, i) => (
              <div key={i}>
                <p className="font-medium text-ink">{item.q}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-mut">{item.a}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* INFORMATIONS PRATIQUES (Qualiopi indicateur 1) */}
        <section
          id="informations-pratiques"
          className="scroll-mt-24 border-t border-line bg-paper2 py-16"
        >
          <Container>
            <Eyebrow>Informations pratiques</Eyebrow>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-ink">
              Tout ce qu’il faut savoir
            </h2>
            <dl className="mt-8 max-w-[90ch] divide-y divide-line">
              {INFOS.map((info, i) => (
                <div key={i} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
                  <dt className="font-medium text-ink">{info.t}</dt>
                  <dd className="text-[14.5px] leading-relaxed text-mut">{info.d}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {/* CTA FINAL */}
        <section className="border-t border-line py-16">
          <Container>
            <div className="max-w-[640px]">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                Prends ta place pour {Y}
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-mut">
                Janvier arrive vite. Tu peux le démarrer avec un plan écrit, une
                date et un rendez-vous pour l’ajuster.
              </p>
              <div className="mt-6">
                <ButtonLink href={ctaHref}>{ctaLabel} →</ButtonLink>
              </div>
            </div>
          </Container>
        </section>
      </main>

      {/* Barre d'inscription fixe sur mobile */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card/95 p-3 backdrop-blur md:hidden">
        <ButtonLink href={ctaHref} className="w-full">
          {ctaLabel} →
        </ButtonLink>
      </div>

      <SiteFooter />
    </>
  );
}

function Section({
  children,
  bg = false,
}: {
  children: React.ReactNode;
  bg?: boolean;
}) {
  return (
    <section className={`border-t border-line py-14 ${bg ? "bg-paper2" : ""}`}>
      <Container>
        <div className="max-w-[820px]">{children}</div>
      </Container>
    </section>
  );
}
