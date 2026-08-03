// Pipeline commercial DULEME — source de vérité unique.
// `status` est stocké en texte libre : changer ces valeurs ne demande aucune
// migration. `type` (prospect | client) est désormais DÉDUIT de l'étape.

export type ClientType = "prospect" | "client";

export type Stage = {
  value: string;
  label: string;
  type: ClientType;
  meaning: string;
  badge: string; // classes du badge (fond + texte)
};

export const CLIENT_STAGES: Stage[] = [
  {
    value: "contact",
    label: "Contact",
    type: "prospect",
    meaning: "Premier contact, rien d'engagé.",
    badge: "bg-mut/15 text-mut",
  },
  {
    value: "prospect",
    label: "Prospect",
    type: "prospect",
    meaning: "A manifesté son intérêt / sa volonté de devenir client.",
    badge: "bg-brass/15 text-brass",
  },
  {
    value: "futur",
    label: "Futur",
    type: "client",
    meaning: "Client engagé qui démarre plus tard.",
    badge: "bg-accent/15 text-accent",
  },
  {
    value: "en_cours",
    label: "En cours",
    type: "client",
    meaning: "Accompagnement en cours.",
    badge: "bg-ok/15 text-ok",
  },
  {
    value: "en_pause",
    label: "En pause",
    type: "client",
    meaning: "Collaboration suspendue temporairement.",
    badge: "bg-warn/15 text-warn",
  },
  {
    value: "cloture",
    label: "Clôturé",
    type: "client",
    meaning: "Mission terminée.",
    badge: "bg-mut/15 text-mut",
  },
];

// Anciennes valeurs → nouvelle étape (affichage tolérant, sans migration DB).
const LEGACY: Record<string, string> = {
  nouveau: "contact",
  interesse: "contact",
  actif: "en_cours",
  client_parcours: "en_cours",
  client_plus_tard: "futur",
  client_bientot: "futur",
  clos: "cloture",
};

const BY_VALUE = new Map(CLIENT_STAGES.map((s) => [s.value, s]));

/** Résout n'importe quelle valeur (même ancienne) vers une étape canonique. */
export function resolveStage(value: string | null | undefined): Stage {
  const v = value ?? "";
  return (
    BY_VALUE.get(v) ??
    BY_VALUE.get(LEGACY[v] ?? "") ?? {
      value: v || "contact",
      label: v || "Contact",
      type: "prospect",
      meaning: "",
      badge: "bg-mut/15 text-mut",
    }
  );
}

export function typeForStatus(value: string | null | undefined): ClientType {
  return resolveStage(value).type;
}
