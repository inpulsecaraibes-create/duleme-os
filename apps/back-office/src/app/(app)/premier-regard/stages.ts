// Pipeline des leads « Premier Regard ». `status` est du texte libre :
// changer ces valeurs ne demande aucune migration.

export type LeadStage = {
  value: string;
  label: string;
  meaning: string;
  badge: string;
};

export const LEAD_STAGES: LeadStage[] = [
  { value: "nouveau", label: "Nouveau", meaning: "Lead reçu, pas encore contacté.", badge: "bg-brass/15 text-brass" },
  { value: "contacte", label: "Contacté", meaning: "Premier contact établi.", badge: "bg-accent/15 text-accent" },
  { value: "rdv", label: "RDV pris", meaning: "Un échange est planifié.", badge: "bg-bord/10 text-bord" },
  { value: "converti", label: "Converti", meaning: "Devenu client.", badge: "bg-ok/15 text-ok" },
  { value: "perdu", label: "Perdu", meaning: "Ne donnera pas suite.", badge: "bg-mut/15 text-mut" },
];

const LEGACY: Record<string, string> = { clos: "perdu" };
const BY_VALUE = new Map(LEAD_STAGES.map((s) => [s.value, s]));

export function resolveLeadStage(value: string | null | undefined): LeadStage {
  const v = value ?? "";
  return (
    BY_VALUE.get(v) ??
    BY_VALUE.get(LEGACY[v] ?? "") ?? {
      value: v || "nouveau",
      label: v || "Nouveau",
      meaning: "",
      badge: "bg-mut/15 text-mut",
    }
  );
}
