/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

/**
 * Logo Qualiopi (seul, sans ICPF) cliquable → ouvre le certificat (PDF servi
 * depuis /public). À placer UNIQUEMENT sur les formations réellement certifiées
 * (DULEME AND CIE, certificat QUA008274), jamais sur les ateliers bien-être.
 */
export function QualiopiBadge({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href="/certificat-qualiopi-QUA008274.pdf"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Voir le certificat Qualiopi de DULEME AND CIE (PDF, nouvel onglet)"
      className={
        "group flex flex-col items-center gap-2 rounded-lg border border-line bg-white transition-colors hover:border-bord " +
        (compact ? "p-3 " : "p-5 ") +
        className
      }
    >
      <img
        src="/qualiopi-logo.jpg"
        alt="Certification Qualiopi — Actions de formation"
        className={compact ? "h-12 w-auto" : "w-full max-w-[300px]"}
      />
      {!compact && (
        <>
          <span className="max-w-[300px] text-center text-[11.5px] leading-snug text-mut">
            La certification qualité a été délivrée au titre de la catégorie
            d&apos;action&nbsp;: <span className="font-semibold text-ink">ACTIONS DE FORMATION</span>.
            Délivrée par ICPF.
          </span>
          <span className="text-[12.5px] font-medium text-accent">
            Voir le certificat →
          </span>
        </>
      )}
    </Link>
  );
}
