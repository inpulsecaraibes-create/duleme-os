import type { Metadata } from "next";
import { Container, Eyebrow, Heading } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Politique de confidentialité — DULEME AND CIE",
  alternates: { canonical: "/legal/confidentialite" },
};

export default function ConfidentialitePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Container>
          <div className="max-w-[760px] py-14">
            <Eyebrow>Protection des données</Eyebrow>
            <Heading className="mt-3">Politique de confidentialité</Heading>
            <p className="mt-4 text-[15px] leading-relaxed text-mut">
              Dernière mise à jour : 10/11/2024.
            </p>
            <p className="mt-1 text-[15px] leading-relaxed text-mut">
              Coordonnées mises à jour le 16/12/2026.
            </p>

            <p className="mt-6 text-[15px] leading-relaxed text-mut">
              DULEME AND CIE — SAS au capital de 600 € — 27 Chemin Malanga, 97215
              Rivière-Salée — SIRET 932 389 844 00014 — RCS Fort-de-France
              932 389 844 — NDA 02973615597. Contact : contact@dulemeandcie.com —
              0696 00 46 75 — Présidente : Mme Téféry DULEME.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              1. Qui est responsable du traitement des données ?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Le responsable du traitement est : DULEME AND CIE, SAS au capital de
              600 €, 27 Chemin Malanga, 97215 Rivière-Salée, SIRET
              932 389 844 00014. Contact : contact@dulemeandcie.com.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              2. Quelles données personnelles sont collectées ?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Nous pouvons être amenés à collecter les données suivantes dans le
              cadre de nos prestations (inscription, demande d&apos;information,
              devis, facturation…) :
            </p>
            <ul className="mt-3 list-disc pl-5 text-[15px] text-mut space-y-1">
              <li>Nom et prénom ;</li>
              <li>Adresse e-mail ;</li>
              <li>Numéro de téléphone ;</li>
              <li>Adresse postale ;</li>
              <li>Informations liées à la facturation ;</li>
              <li>Données professionnelles (statut, entreprise, fonction, etc.) ;</li>
              <li>Historique des prestations et échanges.</li>
            </ul>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Aucune donnée sensible (origine raciale, santé, opinions politiques,
              etc.) n&apos;est collectée sans consentement explicite.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              3. Pourquoi collectons-nous vos données ?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Les données collectées sont utilisées uniquement dans le cadre de :
              la gestion administrative des demandes et devis ; la fourniture des
              prestations (formations, accompagnement, conseil) ; la facturation et
              les obligations comptables ; l&apos;envoi d&apos;informations liées aux
              prestations ; l&apos;amélioration continue de nos services ; le respect
              de nos obligations légales.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              4. Base légale du traitement
            </h2>
            <ul className="mt-3 list-disc pl-5 text-[15px] text-mut space-y-1">
              <li>Exécution du contrat (prestations de service) ;</li>
              <li>Obligation légale (facturation, comptabilité) ;</li>
              <li>
                Consentement (communications commerciales ou inscription à une
                newsletter) ;
              </li>
              <li>Intérêt légitime (suivi de la relation client).</li>
            </ul>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              5. Combien de temps vos données sont-elles conservées ?
            </h2>
            <ul className="mt-3 list-disc pl-5 text-[15px] text-mut space-y-1">
              <li>3 ans après le dernier contact pour les prospects ;</li>
              <li>
                5 à 10 ans pour les clients, en conformité avec les obligations
                comptables et fiscales ;
              </li>
              <li>Durée du contrat pour les données liées aux prestations.</li>
            </ul>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              6. Qui a accès à vos données ?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Vos données ne sont jamais vendues ni cédées à des tiers sans votre
              consentement. Elles peuvent être transmises uniquement à des tiers
              nécessaires à l&apos;exécution de la prestation ou à la gestion
              administrative (expert-comptable, prestataire technique sécurisé,
              organismes financeurs).
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              7. Quels sont vos droits ?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Conformément à la réglementation, vous disposez des droits suivants :
              droit d&apos;accès, de rectification, d&apos;opposition ou de
              limitation, à l&apos;effacement (« droit à l&apos;oubli »), à la
              portabilité, et de retirer votre consentement à tout moment. Pour
              exercer ces droits : contact@dulemeandcie.com.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Vous pouvez également introduire une réclamation auprès de la CNIL
              (www.cnil.fr) si vous estimez que vos droits ne sont pas respectés.
            </p>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
