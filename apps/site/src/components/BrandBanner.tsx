/* eslint-disable @next/next/no-img-element */

/**
 * Bandeau de marque DULEME AND CIE.
 * - À l'écran : version fond foncé (bordeaux).
 * - À l'impression : version fond clair (économie d'encre, en-tête de document).
 * Le logo est ainsi présent en haut de chaque page de l'espace formation.
 */
export function BrandBanner() {
  return (
    <div className="w-full border-b border-line">
      <img
        src="/banniere-duleme-sombre.png"
        alt="DULEME AND CIE"
        className="block w-full print:hidden"
      />
      <img
        src="/banniere-duleme-claire.png"
        alt="DULEME AND CIE"
        className="hidden w-full print:block"
      />
    </div>
  );
}
