import type { Metadata } from "next";
import { Container, Eyebrow, Heading } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QuestionnaireForm, type FieldDef } from "@/components/QuestionnaireForm";

const FORM_PSH =
  "https://docs.google.com/forms/d/e/1FAIpQLSeVE8aZxlXiGFhBmLOO2jWUDeJTLv5E-e-f0hZc69h44_cMUg/viewform";

export const metadata: Metadata = {
  title: "Questionnaire de positionnement",
  description:
    "Avant la formation, ce court questionnaire nous aide à comprendre votre situation et à adapter l'accompagnement.",
  alternates: { canonical: "/formation/positionnement" },
  robots: { index: false, follow: true },
};

const FIELDS: FieldDef[] = [
  { name: "nom", label: "Nom et prénom", type: "text", required: true },
  { name: "entreprise", label: "Entreprise", type: "text", required: true },
  { name: "email", label: "E-mail", type: "email", required: true },
  {
    name: "activite",
    label: "Votre activité en une phrase",
    type: "textarea",
    required: true,
    placeholder: "Ce que vous faites, pour qui.",
  },
  {
    name: "anciennete",
    label: "Depuis combien de temps dirigez-vous cette entreprise ?",
    type: "text",
  },
  // ── Auto-évaluation de départ, alignée sur les objectifs de « À l'endroit ».
  //    Les mêmes items sont repris à la sortie pour mesurer la progression.
  {
    name: "eval_incoherences",
    label:
      "Aujourd'hui, à combien voyez-vous clairement les incohérences de votre entreprise (prix, offre, positionnement) ? (1 = pas du tout, 5 = très clairement)",
    type: "rating",
    required: true,
  },
  {
    name: "eval_sans_vous",
    label:
      "Aujourd'hui, à combien votre entreprise tourne-t-elle sans vous ? (1 = tout repose sur moi, 5 = elle tourne sans moi)",
    type: "rating",
    required: true,
  },
  {
    name: "eval_recul",
    label:
      "Aujourd'hui, à combien avez-vous un plan clair pour prendre du recul et vous retirer de l'opérationnel ? (1 = aucun plan, 5 = plan clair)",
    type: "rating",
    required: true,
  },
  {
    name: "score_depart",
    label: "Votre score de départ — « Ma boîte est à l'endroit à … % »",
    type: "text",
    placeholder: "ex. 40 %",
  },
  {
    name: "attente",
    label: "L'objectif que vous vous fixez pour cette formation",
    type: "textarea",
    required: true,
    placeholder: "Ce que vous voulez qui ait changé à la fin.",
  },
  {
    name: "amenagement",
    label:
      "Souhaitez-vous que nous adaptions l'accueil, le rythme ou les supports pour que vous suiviez la formation dans les meilleures conditions ?",
    type: "textarea",
    placeholder:
      "Dites-nous ce dont vous avez besoin, on en discute avec vous. Un formulaire d'analyse des besoins dédié peut vous être transmis.",
  },
];

export default function PositionnementPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Container>
          <div className="max-w-[720px] py-14">
            <Eyebrow>Avant la formation</Eyebrow>
            <Heading className="mt-3">Questionnaire de positionnement</Heading>
            <p className="mt-4 text-[16px] leading-relaxed text-mut">
              Quelques questions pour comprendre où vous en êtes avant de
              commencer. Vos réponses nous servent à adapter l'accompagnement à
              votre situation réelle — il n'y a pas de bonne ou de mauvaise
              réponse.
            </p>
            <div className="mt-6 rounded-lg border border-line bg-paper2 p-4 text-[14px] leading-relaxed text-mut">
              Situation de handicap ou besoin d&apos;aménagement particulier ?
              Un{" "}
              <a
                href={FORM_PSH}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline underline-offset-2 hover:text-bord"
              >
                formulaire d&apos;analyse des besoins dédié
              </a>{" "}
              vous permet de nous en dire plus, en toute confidentialité. Nous
              vous recontactons ensuite pour adapter l&apos;accueil, le rythme et
              les supports.
            </div>
            <div className="mt-10">
              <QuestionnaireForm
                endpoint="/api/formation/submit"
                kind="positionnement"
                fields={FIELDS}
                submitLabel="Envoyer mes réponses"
                successTitle="Merci, c'est noté."
                successText="Vos réponses nous aident à préparer votre accompagnement. À très vite."
              />
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
