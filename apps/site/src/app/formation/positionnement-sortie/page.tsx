import type { Metadata } from "next";
import { Container, Eyebrow, Heading } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QuestionnaireForm, type FieldDef } from "@/components/QuestionnaireForm";

export const metadata: Metadata = {
  title: "Questionnaire de positionnement — sortie",
  description:
    "À la fin de la formation, ces questions mesurent le chemin parcouru depuis le début.",
  alternates: { canonical: "/formation/positionnement-sortie" },
  robots: { index: false, follow: true },
};

// Mêmes items d'auto-évaluation qu'à l'entrée (/formation/positionnement) :
// l'écart entrée → sortie mesure la progression. + objectif atteint.
const FIELDS: FieldDef[] = [
  { name: "nom", label: "Nom et prénom", type: "text", required: true },
  { name: "entreprise", label: "Entreprise", type: "text", required: true },
  { name: "email", label: "E-mail", type: "email", required: true },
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
    name: "score_arrivee",
    label: "Votre score aujourd'hui — « Ma boîte est à l'endroit à … % »",
    type: "text",
    placeholder: "ex. 70 %",
  },
  {
    name: "objectif_atteint",
    label: "Avez-vous atteint l'objectif que vous aviez fixé à l'entrée ?",
    type: "radio",
    required: true,
    options: ["Oui", "En partie", "Pas encore"],
  },
  {
    name: "objectif_detail",
    label: "En quelques mots : qu'est-ce qui a changé ?",
    type: "textarea",
  },
];

export default function PositionnementSortiePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Container>
          <div className="max-w-[720px] py-14">
            <Eyebrow>À la fin de la formation</Eyebrow>
            <Heading className="mt-3">Questionnaire de positionnement — sortie</Heading>
            <p className="mt-4 text-[16px] leading-relaxed text-mut">
              Les mêmes questions qu'au début, pour mesurer ensemble le chemin
              parcouru. Répondez honnêtement : l'écart entre le avant et le après,
              c'est ce qui compte.
            </p>
            <div className="mt-10">
              <QuestionnaireForm
                endpoint="/api/formation/submit"
                kind="positionnement_sortie"
                fields={FIELDS}
                submitLabel="Envoyer mes réponses"
                successTitle="Merci, c'est noté."
                successText="Vos réponses nous permettent de mesurer votre progression. Bravo pour le chemin parcouru."
              />
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
