import type { Metadata } from "next";
import { Container, Eyebrow, Heading } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Règlement intérieur — DULEME AND CIE",
  alternates: { canonical: "/legal/reglement-interieur" },
};

export default function ReglementInterieurPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Container>
          <div className="max-w-[760px] py-14">
            <Eyebrow>Organisme de formation certifié Qualiopi</Eyebrow>
            <Heading className="mt-3">Règlement intérieur</Heading>
            <p className="mt-4 text-[15px] leading-relaxed text-mut">
              Dernière mise à jour : 20 novembre 2024.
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
              Article 1 — Objet et champ d&apos;application
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Conformément aux articles L.6352-3, L.6352-4 et R.6352-1 à R.6352-15
              du Code du travail, le présent règlement a pour objet de déterminer
              les principales mesures applicables en matière de santé, de sécurité
              et de discipline aux stagiaires de l&apos;Organisme de Formation. Tout
              stagiaire doit respecter les termes du présent règlement durant toute
              la durée de l&apos;action de formation. Lorsque la formation a lieu
              sur le site de l&apos;entreprise, le règlement intérieur applicable
              est celui de l&apos;entreprise.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Article 2 — Hygiène et sécurité
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              La prévention des risques d&apos;accidents et de maladies est
              impérative et exige de chacun le respect total des prescriptions
              applicables en matière d&apos;hygiène et de sécurité. Les consignes
              générales et particulières de sécurité en vigueur doivent être
              strictement respectées sous peine de sanctions disciplinaires.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Propreté des locaux : les stagiaires doivent maintenir en ordre et en
              état de propreté les locaux où se déroule la formation. Alcool et
              produits stupéfiants : l&apos;introduction et la consommation de
              produits stupéfiants ou de boissons alcoolisées sont strictement
              interdites ; il est interdit de pénétrer ou de demeurer dans
              l&apos;établissement en état d&apos;ivresse ou sous l&apos;emprise de
              stupéfiants.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Consignes incendie : les consignes et le plan de localisation des
              extincteurs et des issues de secours sont affichés dans les locaux.
              Les stagiaires exécutent sans délai l&apos;ordre d&apos;évacuation.
              Accident : tout accident ou incident doit être immédiatement déclaré
              à l&apos;Organisme de Formation ; conformément à l&apos;article
              R.6342-3 du Code du travail, l&apos;accident fait l&apos;objet
              d&apos;une déclaration auprès de la caisse de sécurité sociale. Il est
              interdit de fumer ou de vapoter dans les locaux ; cela reste possible
              à l&apos;extérieur pendant les pauses.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Article 3 — Horaires, absences et retards
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Les horaires sont communiqués aux stagiaires au préalable et doivent
              être respectés. Sauf autorisation expresse, les stagiaires ne peuvent
              s&apos;absenter pendant les heures de formation. L&apos;émargement est
              signé au début ou à la fin de chaque atelier selon la pratique de
              l&apos;Organisme. En cas d&apos;absence ou de retard, le stagiaire en
              informe l&apos;Organisme dans les plus brefs délais et s&apos;en
              justifie ; l&apos;employeur est informé des absences. Pour les
              stagiaires financés par un tiers (OPCO, France Travail, Caisse des
              Dépôts), les absences non justifiées entraînent une retenue
              proportionnelle sur la prise en charge.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Article 4 — Gestion des abandons
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              L&apos;Organisme met en œuvre tous les moyens pédagogiques pour
              favoriser l&apos;engagement des stagiaires : questionnaire en amont,
              ateliers pratiques et mises en situation, feedback personnalisé,
              supports et ressources complémentaires. En cas d&apos;abandon constaté
              au cours de formations de plus de deux jours, une procédure est
              engagée : contact du stagiaire (et de l&apos;employeur le cas échéant)
              dès le premier jour, recueil des raisons, proposition d&apos;une autre
              session en cas de force majeure justifiée, analyse des causes et
              recherche de solutions. À défaut d&apos;accord dans les cinq (5) jours
              suivant le premier courriel de constat, l&apos;abandon est considéré
              comme total.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Article 5 — Comportement
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Tout stagiaire doit avoir un comportement garantissant le bon
              déroulement des formations et le respect des règles de savoir-vivre.
              Il est interdit de modifier, d&apos;utiliser à une fin tierce ou de
              diffuser les supports sans autorisation ; de modifier les réglages des
              ordinateurs ; d&apos;utiliser son téléphone à des fins étrangères à la
              formation ; d&apos;écrire insultes, propos vulgaires ou messages
              agressifs dans l&apos;espace de formation et les échanges. Le stagiaire
              accepte que ses messages soient modérés si nécessaire ; en cas de
              récidive, l&apos;Organisme peut prendre des sanctions.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Article 6 — Accès aux locaux
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Les stagiaires ont accès aux locaux exclusivement pour suivre le stage
              auquel ils sont inscrits et ne peuvent y entrer ou y demeurer à
              d&apos;autres fins, sauf autorisation. Il leur est interdit d&apos;être
              accompagnés de personnes non inscrites.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Article 7 — Utilisation du matériel
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Tout stagiaire conserve en bon état le matériel et la documentation
              mis à disposition ; l&apos;usage à des fins personnelles est interdit.
              La diffusion des codes d&apos;accès à l&apos;extranet est interdite. À
              la fin du stage, le stagiaire restitue tout matériel appartenant à
              l&apos;Organisme, hors documents pédagogiques distribués. La
              documentation est protégée au titre des droits d&apos;auteur et
              réservée à un usage personnel. Sauf dérogation expresse, il est
              interdit d&apos;enregistrer ou de filmer les sessions.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Article 8 — Vol ou dégradation des biens personnels
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              L&apos;Organisme décline toute responsabilité en cas de perte, vol ou
              détérioration d&apos;objets personnels déposés par les stagiaires dans
              les locaux de formation.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Article 9 — Sanctions
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Tout agissement fautif pourra, selon sa gravité, faire l&apos;objet de
              l&apos;une des sanctions suivantes, sans ordre imposé : rappel à
              l&apos;ordre ; avertissement écrit ; blâme ; exclusion temporaire ;
              exclusion définitive. L&apos;Organisme informe le cas échéant
              l&apos;employeur et/ou le financeur du stage.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Article 10 — Procédure disciplinaire
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Conformément à l&apos;article R.6352-4 du Code du travail, aucune
              sanction ne peut être prononcée sans que le stagiaire ait été informé
              au préalable des griefs. Lorsqu&apos;une sanction est envisagée,
              l&apos;Organisme convoque le stagiaire (lettre recommandée AR ou remise
              contre décharge) en indiquant l&apos;objet, la date, l&apos;heure et le
              lieu de l&apos;entretien, sauf si la sanction n&apos;a pas
              d&apos;incidence sur la présence. Le stagiaire peut se faire assister.
              La sanction ne peut intervenir moins d&apos;un jour franc ni plus de
              quinze (15) jours après l&apos;entretien ; elle fait l&apos;objet
              d&apos;une notification écrite et motivée.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Article 11 — Représentation des stagiaires
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Pour les stages de plus de 500 heures, il est procédé à
              l&apos;élection d&apos;un délégué titulaire et d&apos;un délégué
              suppléant conformément aux articles R.6352-9 et suivants du Code du
              travail. En cas d&apos;impossibilité, un PV de carence est transmis au
              préfet de région. Les délégués présentent les réclamations relatives
              aux conditions d&apos;hygiène, de sécurité et à l&apos;application du
              règlement intérieur.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Article 12 — Publicité
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Un exemplaire du présent règlement est remis à chaque stagiaire lors
              de sa convocation et annexé à la convention ou au contrat de formation
              signé entre l&apos;Organisme et le bénéficiaire ou stagiaire.
            </p>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
