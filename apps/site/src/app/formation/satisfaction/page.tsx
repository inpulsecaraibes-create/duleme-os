import type { Metadata } from "next";
import { Container, Eyebrow, Heading } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QuestionnaireForm, type FieldDef } from "@/components/QuestionnaireForm";

export const metadata: Metadata = {
  title: "Questionnaire de satisfaction",
  description:
    "Votre avis après la formation : il nourrit notre démarche qualité et nous aide à nous améliorer.",
  alternates: { canonical: "/formation/satisfaction" },
  robots: { index: false, follow: true },
};

const FIELDS: FieldDef[] = [
  {
    name: "formation",
    label: "Quelle formation avez-vous suivie ?",
    type: "select",
    required: true,
    options: [
      "À l'endroit",
      "Neurosciences de la récupération",
      "Un atelier",
    ],
  },
  { name: "date", label: "Date de la formation", type: "text", placeholder: "ex. février 2027" },
  { name: "nom", label: "Votre nom (facultatif)", type: "text" },
  {
    name: "un_mot",
    label: "La formation en un mot",
    type: "text",
    required: true,
    placeholder: "Le mot qui vous vient.",
  },
  {
    name: "note_contenu",
    label: "Le contenu a répondu à mes attentes",
    type: "rating",
    required: true,
  },
  {
    name: "note_animation",
    label: "La qualité de l'animation",
    type: "rating",
    required: true,
  },
  {
    name: "note_organisation",
    label: "L'organisation (accueil, informations, lieu)",
    type: "rating",
    required: true,
  },
  {
    name: "note_utile",
    label: "Ce que je vais réutiliser concrètement dans mon entreprise",
    type: "rating",
    required: true,
  },
  {
    name: "recommande",
    label: "Recommanderiez-vous cette formation ?",
    type: "radio",
    required: true,
    options: ["Oui", "Non"],
  },
  {
    name: "apprecie",
    label: "Ce que vous avez le plus apprécié",
    type: "textarea",
  },
  {
    name: "ameliorer",
    label: "Ce que nous pourrions améliorer",
    type: "textarea",
  },
  {
    name: "consent",
    label:
      "J'autorise DULEME AND CIE à utiliser un extrait anonymisé de mon avis comme témoignage.",
    type: "consent",
  },
];

export default function SatisfactionPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Container>
          <div className="max-w-[720px] py-14">
            <Eyebrow>Après la formation</Eyebrow>
            <Heading className="mt-3">Votre avis compte</Heading>
            <p className="mt-4 text-[16px] leading-relaxed text-mut">
              Merci d'avoir participé. Votre retour, même critique, nourrit notre
              démarche qualité et nous aide à faire mieux — c'est précieux.
            </p>
            <div className="mt-10">
              <QuestionnaireForm
                endpoint="/api/formation/submit"
                kind="satisfaction"
                fields={FIELDS}
                submitLabel="Envoyer mon avis"
                successTitle="Merci infiniment."
                successText="Votre retour est bien enregistré. Il compte vraiment pour la suite."
              />
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
