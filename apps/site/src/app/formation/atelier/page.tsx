import type { Metadata } from "next";
import { Container, Eyebrow, Heading } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QuestionnaireForm, type FieldDef } from "@/components/QuestionnaireForm";
import { ATELIERS_OPTIONS } from "@/content/ateliers";

export const metadata: Metadata = {
  title: "S'inscrire à un atelier",
  description:
    "Manifestez votre intérêt pour un atelier DULEME AND CIE. Nous revenons vers vous avec les dates et les modalités.",
  alternates: { canonical: "/formation/atelier" },
  robots: { index: false, follow: true },
};

const FIELDS: FieldDef[] = [
  { name: "prenom", label: "Prénom", type: "text", required: true },
  { name: "nom", label: "Nom", type: "text", required: true },
  { name: "email", label: "E-mail", type: "email", required: true },
  { name: "telephone", label: "Téléphone", type: "tel" },
  {
    name: "atelier",
    label: "Quel atelier vous intéresse ?",
    type: "select",
    required: true,
    options: [
      ...ATELIERS_OPTIONS,
      "Le pass 2 ateliers",
      "Plusieurs — prévenez-moi",
    ],
  },
  {
    name: "message",
    label: "Un mot sur ce que vous en attendez (facultatif)",
    type: "textarea",
  },
  {
    name: "consent",
    label:
      "J'accepte d'être recontacté·e par DULEME AND CIE au sujet des ateliers.",
    type: "consent",
  },
];

export default function AtelierPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Container>
          <div className="max-w-[720px] py-14">
            <Eyebrow>Ateliers</Eyebrow>
            <Heading className="mt-3">S'inscrire à un atelier</Heading>
            <p className="mt-4 text-[16px] leading-relaxed text-mut">
              Des formats courts pour avancer sur un sujet précis. Choisissez
              votre atelier ci-dessous : nous vous rappelons pour confirmer votre
              place.{" "}
              <a
                href="/formation/ateliers"
                className="underline hover:text-accent"
              >
                Voir le détail des ateliers →
              </a>
            </p>
            <div className="mt-10">
              <QuestionnaireForm
                endpoint="/api/formation/submit"
                kind="atelier"
                fields={FIELDS}
                submitLabel="M'inscrire / être prévenu·e"
                successTitle="C'est noté, merci."
                successText="Nous revenons vers vous avec les dates et les informations pratiques."
              />
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
