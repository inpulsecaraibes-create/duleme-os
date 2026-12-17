import type { Metadata } from "next";
import { Container, Eyebrow, Heading } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QuestionnaireForm, type FieldDef } from "@/components/QuestionnaireForm";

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
  {
    name: "prix",
    label: "Vos prix aujourd'hui : comment les avez-vous fixés ?",
    type: "textarea",
  },
  {
    name: "sansVous",
    label: "Qu'est-ce qui s'arrête dans l'entreprise quand vous n'êtes pas là ?",
    type: "textarea",
  },
  {
    name: "attente",
    label: "Qu'est-ce que vous voulez qui ait changé à la fin de la formation ?",
    type: "textarea",
    required: true,
  },
  {
    name: "handicap",
    label:
      "Avez-vous besoin d'un aménagement particulier (situation de handicap) ?",
    type: "text",
    placeholder: "Si oui, précisez. Sinon, laissez vide.",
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
