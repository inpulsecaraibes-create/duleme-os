import type { Metadata } from "next";
import { Container, Eyebrow, Heading } from "@duleme/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Mentions légales — DULEME AND CIE",
  alternates: { canonical: "/legal/mentions-legales" },
};

export default function MentionsLegalesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Container>
          <div className="max-w-[760px] py-14">
            <Eyebrow>Informations légales</Eyebrow>
            <Heading className="mt-3">Mentions légales</Heading>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Éditeur du site
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              SAS DULEME AND CIE, société par actions simplifiée au capital social
              de 600 €.
            </p>
            <ul className="mt-3 list-disc pl-5 text-[15px] text-mut space-y-1">
              <li>RCS Fort-de-France : 932 389 844</li>
              <li>SIRET (siège) : 932 389 844 00014</li>
              <li>Code APE : 85.59A</li>
              <li>Siège social : 27 chemin Malanga, 97215 Rivière-Salée, Martinique</li>
            </ul>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Directrice de la publication
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Téféry DULEME.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Contact
            </h2>
            <ul className="mt-3 list-disc pl-5 text-[15px] text-mut space-y-1">
              <li>contact@dulemeandcie.com</li>
              <li>0696 00 46 75</li>
            </ul>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Activité et déclaration d&apos;activité
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Organisme de formation. Déclaration d&apos;activité (NDA)
              n° 02973615597 enregistrée auprès du préfet de région Martinique.
              Cet enregistrement ne vaut pas agrément de l&apos;État.
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Certification
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Certification Qualiopi n° QUA008274 délivrée par ICPF au titre de la
              catégorie ACTIONS DE FORMATION (valable du 04/03/2025 au 03/03/2028).
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              TVA
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              TVA non applicable
              {/* À COMPLÉTER : régime de TVA à confirmer par le comptable — ne pas citer d'article de loi au hasard */}
            </p>

            <h2 className="font-serif text-2xl font-semibold mt-10 mb-3">
              Hébergeur
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mut">
              Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA —
              vercel.com.
            </p>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
