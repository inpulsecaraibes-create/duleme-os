import type { Metadata } from "next";
import { Container, Eyebrow, Heading } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Conditions Générales de Vente — DULEME AND CIE",
  alternates: { canonical: "/legal/cgv" },
};

export default function CgvPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Container>
          <div className="max-w-[760px] py-14">
            <Eyebrow>Mentions légales &amp; conditions</Eyebrow>
            <Heading className="mt-3">Conditions Générales de Vente</Heading>
            <p className="mt-4 text-[15px] leading-relaxed text-mut">
              DULEME AND CIE — Version 1, valable à compter du 01/10/2024.
            </p>
            <p className="mt-1 text-[15px] leading-relaxed text-mut">
              Dernière mise à jour : 16/12/2026.
            </p>

            <p className="mt-6 text-[15px] leading-relaxed text-mut">
              DULEME AND CIE — SAS au capital de 600 € — 27 Chemin Malanga, 97215
              Rivière-Salée — SIRET 932 389 844 00014 — RCS Fort-de-France
              932 389 844 — NDA 02973615597. Contact : contact@dulemeandcie.com —
              0696 00 46 75 — Présidente : Mme Téféry DULEME.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              1. Mentions légales du Prestataire
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              DULEME AND CIE, société par actions simplifiée au capital social de
              600 €, siège social 27 Chemin Malanga, 97215 Rivière-Salée,
              immatriculée au RCS de Fort-de-France sous le numéro 932 389 844,
              représentée par Mme Téféry DULEME, Présidente. Contact :
              contact@dulemeandcie.com — 0696 00 46 75.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Partie I — Conditions applicables aux clients particuliers
            </h2>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              2. Objet
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Les présentes CGV s&apos;appliquent à toutes les prestations
              proposées par le Prestataire à des clients consommateurs
              (particuliers) : formations (présentielles ou à distance),
              accompagnements, conseils personnalisés.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              3. Conditions d&apos;accès et inscription
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Certaines prestations nécessitent une inscription préalable
              (notamment les formations) ou une prise de rendez-vous. L&apos;accès
              est soumis à la validation de l&apos;inscription par le Prestataire.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              4. Tarifs et paiement
            </h2>
            <ul className="mt-3 list-disc pl-5 text-[15px] text-mut space-y-1">
              <li>Les prix sont affichés TTC (toutes taxes comprises).</li>
              <li>
                Un acompte de 30 % est exigé à la commande, sauf indication
                contraire.
              </li>
              <li>
                Le solde est exigible au plus tard le jour de la prestation, sauf
                si un paiement en plusieurs fois est convenu par écrit.
              </li>
              <li>Moyens de paiement acceptés : virement, PayPal, espèces.</li>
            </ul>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              5. Droit de rétractation
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Conformément à l&apos;article L221-18 du Code de la consommation, le
              Client dispose d&apos;un délai de 14 jours à compter de la conclusion
              du contrat (inscription) pour se rétracter, sans motif ni pénalité.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Exceptions (article L221-28) : le droit de rétractation ne
              s&apos;applique pas si la formation débute moins de 14 jours après
              l&apos;inscription, ou si la formation a débuté avec l&apos;accord
              exprès du Client avant la fin du délai.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Formule de renonciation : « Le Client renonce expressément à son
              droit de rétractation si la formation commence avant la fin du délai
              légal de 14 jours, conformément à l&apos;article L221-28 du Code de
              la consommation. »
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              6. Politique d&apos;annulation et remboursement
            </h2>
            <ul className="mt-3 list-disc pl-5 text-[15px] text-mut space-y-1">
              <li>
                Annulation 30 jours ou plus avant la prestation : remboursement
                intégral.
              </li>
              <li>Annulation entre 8 et 29 jours : remboursement de 50 %.</li>
              <li>Annulation 7 jours ou moins : aucun remboursement.</li>
            </ul>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              7. Responsabilité et garantie
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Le Prestataire est tenu à une obligation de moyens. Aucune garantie
              de résultat ne peut être exigée. Le Client bénéficie des garanties
              légales (articles L217-3 à L217-20 du Code de la consommation) pour
              les contenus numériques : conformité, absence de vices cachés.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Partie II — Conditions applicables aux clients professionnels
            </h2>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              8. Objet et prestations
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Les présentes CGV s&apos;appliquent à toutes les prestations
              fournies aux professionnels (entrepreneurs individuels, sociétés,
              associations…) : formations, accompagnements, prestations de
              conseil.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              9. Tarifs et modalités de paiement
            </h2>
            <ul className="mt-3 list-disc pl-5 text-[15px] text-mut space-y-1">
              <li>Les prix sont affichés HT (hors taxes).</li>
              <li>
                Un acompte de 30 % est demandé à la commande (sauf mention
                contraire sur devis).
              </li>
              <li>
                Le solde est exigible sous 30 jours après exécution de la
                prestation.
              </li>
            </ul>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Retard de paiement — conformément à l&apos;article L441-10 du Code de
              commerce : pénalités de retard de 10 % annuel (ou taux BCE + 10
              points selon les cas) ; indemnité forfaitaire pour frais de
              recouvrement de 40 € automatique.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              10. Conditions spécifiques pour les financements externes
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              En cas de prise en charge par un organisme tiers (OPCO, France
              Travail, etc.) : le Client s&apos;engage à fournir tous les
              justificatifs requis ; en cas de refus ou de défaut de prise en
              charge, la totalité du coût reste à la charge du Client ; un
              engagement écrit de l&apos;organisme peut être exigé pour valider
              l&apos;inscription.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              11. Responsabilité et garanties
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              L&apos;Entreprise n&apos;est soumise à aucune garantie commerciale
              sauf mention spécifique. Le Prestataire ne peut être tenu
              responsable de l&apos;utilisation des conseils hors contexte, de
              l&apos;absence de résultats commerciaux liés à la mise en œuvre, ni
              de bugs ou interruptions des formations en ligne indépendants de sa
              volonté.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Partie III — Dispositions communes
            </h2>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              12. Propriété intellectuelle
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Tous les supports, outils et contenus remis dans le cadre des
              prestations (documents, vidéos, slides, méthodes) sont la propriété
              exclusive du Prestataire. Toute reproduction ou diffusion, sans
              accord écrit, est interdite.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              13. Confidentialité
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Les deux parties s&apos;engagent à garder confidentielles toutes les
              informations échangées dans le cadre de la prestation. Cette
              obligation perdure pendant 2 ans après la fin du contrat.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              14. Protection des données personnelles (RGPD)
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Conformément au RGPD : « Les données personnelles collectées sont
              utilisées exclusivement pour la gestion des prestations et ne sont
              jamais cédées à des tiers sans consentement explicite. » Le Client
              peut exercer ses droits d&apos;accès, rectification, suppression ou
              opposition en écrivant à contact@dulemeandcie.com.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              15. Loi applicable et litiges
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Les présentes CGV sont régies par le droit français. En cas de
              litige, et à défaut d&apos;accord amiable, la compétence est
              attribuée aux tribunaux de Fort-de-France.
            </p>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
