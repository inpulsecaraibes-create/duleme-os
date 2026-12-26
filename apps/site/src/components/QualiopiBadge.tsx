/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

/**
 * Bandeau Qualiopi OFFICIEL (version du kit, non modifiée) : logo + Marianne +
 * mention de la catégorie « ACTIONS DE FORMATION » + « Délivrée par ICPF ».
 * Cliquable → ouvre le certificat (PDF servi depuis /public).
 *
 * La certification porte sur l'organisme DULEME AND CIE au titre des actions de
 * formation (certificat QUA008274), PAS sur une formation ou un atelier en
 * particulier. Charte d'usage Qualiopi (mars 2023) : la marque est interdite
 * « dans une publicité pour une action de formation en particulier » et « sur
 * tout support dédié uniquement à une action de formation ». À placer donc
 * uniquement là où DULEME AND CIE se présente comme organisme (accueil, à
 * propos) ; jamais dans l'encadré d'une formation ou d'un atelier précis.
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
        src="/qualiopi-actions-de-formation.jpg"
        alt="Certification Qualiopi — catégorie Actions de formation, délivrée par ICPF"
        className={compact ? "h-12 w-auto" : "w-full"}
      />
      {!compact && (
        <span className="text-[12.5px] font-medium text-accent">
          Voir le certificat →
        </span>
      )}
    </Link>
  );
}
