import type { Metadata } from "next";
import { Container, Eyebrow, Heading } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QuestionnaireForm, type FieldDef } from "@/components/QuestionnaireForm";

export const metadata: Metadata = {
  title: "Questionnaire de satisfaction — à froid",
  description:
    "Quelques mois après la formation : ce que vous en gardez, ce que ça a changé concrètement.",
  alternates: { canonical: "/formation/satisfaction-froid" },
  robots: { index: false, follow: true },
};

const FIELDS: FieldDef[] = [
  {
    name: "formation",
    label: "Quelle formation avez-vous suivie ?",
    type: "select",
    required: true,
    options: ["À l'endroit", "Neurosciences de la récupération", "Un atelier"],
  },
  { name: "date", label: "À quelle période ?", type: "text", placeholder: "ex. février 2027" },
  { name: "nom", label: "Votre nom (facultatif)", type: "text" },
  {
    name: "utilise_encore",
    label:
      "Plusieurs mois après : qu'est-ce que vous utilisez encore de la formation ?",
    type: "textarea",
    required: true,
  },
  {
    name: "change_concret",
    label: "Qu'est-ce que ça a changé concrètement dans votre entreprise ?",
    type: "textarea",
    required: true,
  },
  {
    name: "note_recul",
    label: "Avec le recul, la formation valait le coup",
    type: "rating",
    required: true,
  },
  {
    name: "recommande",
    label: "Recommanderiez-vous cette formation aujourd'hui ?",
    type: "radio",
    required: true,
    options: ["Oui", "Non"],
  },
  {
    name: "un_mot",
    label: "La formation en un mot, avec le recul",
    type: "text",
    placeholder: "Le mot qui vous vient aujourd'hui.",
  },
  {
    name: "consent",
    label:
      "J'autorise DULEME AND CIE à utiliser un extrait anonymisé de mon avis comme témoignage.",
    type: "consent",
  },
];

export default function SatisfactionFroidPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Container>
          <div className="max-w-[720px] py-14">
            <Eyebrow>Quelques mois après la formation</Eyebrow>
            <Heading className="mt-3">Et depuis, qu'est-ce qui est resté ?</Heading>
            <p className="mt-4 text-[16px] leading-relaxed text-mut">
              Une formation réussie se mesure dans la durée, pas seulement le jour
              même. Quelques mois après, dites-nous ce que vous en gardez — c'est ce
              retour-là qui compte vraiment.
            </p>
            <div className="mt-10">
              <QuestionnaireForm
                endpoint="/api/formation/submit"
                kind="satisfaction_froid"
                fields={FIELDS}
                submitLabel="Envoyer mon retour"
                successTitle="Merci infiniment."
                successText="Votre retour à froid est précieux : il nous dit ce qui change vraiment, dans le temps."
              />
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
