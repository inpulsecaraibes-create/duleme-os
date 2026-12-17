import type { Metadata } from "next";
import { Container, Eyebrow, Heading } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QuestionnaireForm, type FieldDef } from "@/components/QuestionnaireForm";

export const metadata: Metadata = {
  title: "Candidater — formation « À l'endroit »",
  description:
    "Déposez votre candidature à la formation « À l'endroit » de DULEME AND CIE. Deux jours pour remettre votre entreprise au service de votre vie.",
  alternates: { canonical: "/formation/candidature" },
  robots: { index: false, follow: true },
};

const FIELDS: FieldDef[] = [
  { name: "prenom", label: "Prénom", type: "text", required: true },
  { name: "nom", label: "Nom", type: "text", required: true },
  { name: "entreprise", label: "Entreprise", type: "text", required: true },
  { name: "email", label: "E-mail", type: "email", required: true, placeholder: "vous@entreprise.com" },
  { name: "telephone", label: "Téléphone", type: "tel", placeholder: "0696 00 00 00" },
  {
    name: "session",
    label: "Quelle session vous intéresse ?",
    type: "select",
    required: true,
    options: [
      "22 février 2027",
      "26 avril 2027",
      "Peu importe — prévenez-moi des prochaines dates",
      "La matinée « À l'endroit » (demi-journée)",
    ],
  },
  {
    name: "message",
    label: "Ce qui vous amène, en quelques mots",
    type: "textarea",
    placeholder: "Là où vous en êtes, ce que vous aimeriez que ça change…",
  },
  {
    name: "consent",
    label:
      "J'accepte d'être recontacté·e par DULEME AND CIE au sujet de ma candidature.",
    type: "consent",
  },
];

export default function CandidaturePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Container>
          <div className="max-w-[720px] py-14">
            <Eyebrow>Formation « À l'endroit »</Eyebrow>
            <Heading className="mt-3">Déposer ma candidature</Heading>
            <p className="mt-4 text-[16px] leading-relaxed text-mut">
              Deux jours, espacés de trois semaines, pour remettre votre
              entreprise au service de votre vie. Laissez-nous vos coordonnées :
              Téféry DULEME revient vers vous pour valider votre participation et
              vous envoyer les informations pratiques.
            </p>
            <div className="mt-10">
              <QuestionnaireForm
                endpoint="/api/formation/submit"
                kind="candidature"
                fields={FIELDS}
                submitLabel="Envoyer ma candidature"
                successTitle="Candidature bien reçue."
                successText="Téféry DULEME revient vers vous très vite pour la suite (confirmation, convention, informations pratiques)."
              />
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
