"use client";

import { useEffect, useState } from "react";
import { Field, Input, Textarea, Checkbox, Button } from "@duleme/ui";

// Version PUBLIQUE d'un atelier (sans le déroulé minuté, réservé au back-office).
export type AtelierPublic = {
  numero: number;
  slug: string;
  titre: string;
  voie: "A" | "B";
  qualiopi: boolean;
  organisme: string;
  accroche: string;
  description: string;
  dateLabel: string;
  horaire: string;
  inscriptionAvant: string;
  duree: string;
  lieu: string;
  intervenants: string[];
  publicVise: string;
  prerequis: string;
  objectifs: string[];
  methodes: string;
  livrable: string;
  evaluation?: string;
  tarif: string;
  option?: string;
  disclaimer?: string;
  partenaire?: string;
  partenaireLogo?: string;
  partenaireLogoSombre?: boolean;
};

// Tarif « par 2 » : chaque paire = 450 €, chaque atelier seul restant = 250 €.
// 1 → 250, 2 → 450, 3 → 700, 4 → 900, 5 → 1150…
function prixAteliers(n: number): number {
  return Math.floor(n / 2) * 450 + (n % 2) * 250;
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-paper2 px-2.5 py-0.5 text-[11.5px] font-medium text-mut">
      {children}
    </span>
  );
}

function Card({
  a,
  selected,
  onToggle,
}: {
  a: AtelierPublic;
  selected: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={
        "overflow-hidden rounded-xl border bg-card transition-all " +
        (selected
          ? "border-bord shadow-lift ring-1 ring-bord"
          : "border-line shadow-card hover:border-bord/50")
      }
    >
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={selected}
        className="flex w-full items-start gap-4 p-5 text-left"
      >
        <span
          className={
            "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors " +
            (selected
              ? "border-bord bg-bord text-paper"
              : "border-line bg-paper2 text-transparent")
          }
          aria-hidden
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 10l3.5 3.5L15 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-1.5">
            {a.qualiopi ? (
              <Chip>Pour votre entreprise</Chip>
            ) : (
              <Chip>Bien-être · La belle vie</Chip>
            )}
            <Chip>{a.dateLabel.replace(" 2026", "")}</Chip>
            <Chip>{a.horaire}</Chip>
            <Chip>12 places</Chip>
          </span>
          <span className="mt-2 block font-serif text-[18px] font-semibold leading-snug text-ink">
            {a.titre}
          </span>
          <span className="mt-1 block text-[13.5px] leading-relaxed text-mut">
            {a.accroche}
          </span>
          <span className="mt-2 block text-[13px] font-semibold text-accent">
            {a.tarif}
            <span className="font-normal text-mut"> · ou pass 2 ateliers 450 €</span>
          </span>
          <span className="mt-1 block text-[12px] text-mut">
            Inscription jusqu'au {a.inscriptionAvant} · 12 places
          </span>
          <span className="mt-3 flex items-start gap-1.5 rounded-lg bg-paper2 px-2.5 py-2 text-[12.5px] leading-snug text-ink">
            <span className="font-bold text-accent" aria-hidden>✓</span>
            <span>
              <span className="font-semibold">Vous repartez avec :</span>{" "}
              {a.livrable}
            </span>
          </span>
        </span>
      </button>

      <details className="group border-t border-line">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-3 text-[13px] font-medium text-mut hover:text-accent">
          <span>Voir le programme</span>
          <span className="transition-transform group-open:rotate-180" aria-hidden>
            ⌄
          </span>
        </summary>
        <div className="space-y-4 px-5 pb-5 text-[13.5px] leading-relaxed">
          <p className="text-mut">{a.description}</p>
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-wide text-mut">
              {a.qualiopi ? "À la fin, vous êtes capable de" : "Objectifs"}
            </p>
            <ul className="mt-1.5 space-y-1.5">
              {a.objectifs.map((o, i) => (
                <li key={i} className="flex gap-2 text-ink">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass" aria-hidden />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
          <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-wide text-mut">Pour qui</dt>
              <dd className="text-ink">{a.publicVise}</dd>
            </div>
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-wide text-mut">Prérequis</dt>
              <dd className="text-ink">{a.prerequis}</dd>
            </div>
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-wide text-mut">Méthodes</dt>
              <dd className="text-ink">{a.methodes}</dd>
            </div>
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-wide text-mut">Ce qu'on emporte</dt>
              <dd className="text-ink">{a.livrable}</dd>
            </div>
          </dl>
          {a.evaluation && (
            <p className="text-mut">
              <span className="font-semibold text-ink">Évaluation : </span>
              {a.evaluation} Certificat de réalisation remis à chaque participant.
            </p>
          )}
          {a.option && (
            <p className="rounded-lg border border-brass/40 bg-paper2 px-3 py-2 text-[13px] text-ink">
              <span className="font-semibold text-accent">En option · </span>
              {a.option}
            </p>
          )}
          <p className="text-[12.5px] text-mut">
            {a.intervenants.join(" · ")} — {a.duree} · {a.lieu}
          </p>
          {!a.qualiopi && (
            <p className="text-[12px] text-mut">
              Atelier en collaboration avec La belle vie by Fabienne REMIR.
            </p>
          )}
          {a.partenaire && (
            <div className="flex items-center gap-2 text-[12px] text-mut">
              <span>En collaboration avec {a.partenaire}.</span>
              {a.partenaireLogo && (
                <span
                  className={
                    "inline-flex items-center rounded-md px-2 py-1 " +
                    (a.partenaireLogoSombre ? "bg-bord" : "bg-paper2 border border-line")
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={a.partenaireLogo}
                    alt={a.partenaire}
                    className="h-6 w-auto"
                  />
                </span>
              )}
            </div>
          )}
          {a.disclaimer && (
            <p className="text-[12px] italic text-mut">{a.disclaimer}</p>
          )}
        </div>
      </details>

      <a
        href={`/formation/ateliers/${a.slug}`}
        className="flex items-center justify-between border-t border-line px-5 py-3 text-[13px] font-semibold text-accent hover:bg-paper2"
      >
        En savoir plus sur cet atelier
        <span aria-hidden>→</span>
      </a>
    </div>
  );
}

export function AteliersInscription({ ateliers }: { ateliers: AtelierPublic[] }) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [dispo, setDispo] = useState<"oui" | "non" | "">("");
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [rappelMoment, setRappelMoment] = useState("Peu importe");
  const [rappelCanal, setRappelCanal] = useState("Appel");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  // Pré-sélection depuis une page de vente : /formation/ateliers?atelier=slug
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pre = params.getAll("atelier");
    if (pre.length) {
      setSelected((prev) => {
        const n = new Set(prev);
        pre.forEach((s) => n.add(s));
        return n;
      });
      setDispo("oui");
    }
  }, []);

  const pro = ateliers.filter((a) => a.qualiopi);
  const bien = ateliers.filter((a) => !a.qualiopi);
  const selectedList = ateliers.filter((a) => selected.has(a.slug));

  const toggle = (slug: string) =>
    setSelected((prev) => {
      const n = new Set(prev);
      if (n.has(slug)) n.delete(slug);
      else n.add(slug);
      return n;
    });

  const canSubmit =
    Boolean(prenom && nom && email && telephone && consent && dispo) &&
    (dispo === "non" || selected.size > 0);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const answers = [
      {
        question: "Ateliers choisis",
        answer:
          selectedList
            .map((a) => `${a.titre} (${a.dateLabel}, ${a.horaire})`)
            .join(" ; ") || "— (aucun atelier coché)",
      },
      {
        question: "Total estimé",
        answer:
          selectedList.length > 0
            ? `${prixAteliers(selectedList.length)} € pour ${selectedList.length} atelier(s)`
            : "—",
      },
      {
        question: "Disponibilité",
        answer:
          dispo === "oui"
            ? "Disponible sur ces dates — souhaite s'inscrire"
            : "Pas disponible sur ces dates — souhaite être prévenu·e des prochaines sessions",
      },
      { question: "Prénom", answer: prenom },
      { question: "Nom", answer: nom },
      { question: "E-mail", answer: email },
      { question: "Téléphone", answer: telephone },
      {
        question: "Préférence de rappel",
        answer: `${rappelMoment} · par ${rappelCanal}`,
      },
      { question: "Message", answer: message },
      { question: "Consentement", answer: consent ? "Oui" : "Non" },
    ];
    try {
      await fetch("/api/formation/submit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind: "atelier", answers }),
      });
    } catch {
      /* dégradable */
    }
    setBusy(false);
    setDone(true);
  }

  if (done) {
    return (
      <div className="rounded-xl border border-line bg-paper2 p-8 text-center">
        <p className="font-serif text-2xl font-semibold text-accent">
          C'est noté, merci !
        </p>
        <p className="mx-auto mt-3 max-w-[48ch] text-[15px] text-mut">
          {dispo === "non"
            ? "On garde votre intérêt précieusement et on vous prévient dès que de nouvelles dates sont fixées."
            : "On vous rappelle sous 48 h pour confirmer votre place et les modalités. À très vite."}
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* ÉTAPE 1 — choix */}
      <div>
        <h3 className="font-serif text-xl font-semibold text-ink">
          1 · Choisissez vos ateliers
        </h3>
        <p className="mt-1 text-[14px] text-mut">
          Cochez tous ceux qui vous intéressent — un, deux, ou plus.
        </p>
        <p className="mt-2 text-[13px] text-mut">
          <strong className="text-ink">Le tarif va par deux :</strong> 1 atelier
          250 € · 2 ateliers 450 € · 3 → 700 € · 4 → 900 €…
        </p>

        <p className="mt-6 text-[12px] font-semibold uppercase tracking-wide text-accent">
          Pour votre entreprise · organisme de formation certifié
        </p>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {pro.map((a) => (
            <Card key={a.slug} a={a} selected={selected.has(a.slug)} onToggle={() => toggle(a.slug)} />
          ))}
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-paper2 px-4 py-3">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wide text-accent">
              Pour vous · bien-être &amp; création
            </p>
            <p className="mt-0.5 text-[13px] text-mut">
              En collaboration avec La belle vie by Fabienne REMIR
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-la-belle-vie.png"
            alt="La belle vie by Fabienne"
            className="h-12 w-auto rounded-md"
          />
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {bien.map((a) => (
            <Card key={a.slug} a={a} selected={selected.has(a.slug)} onToggle={() => toggle(a.slug)} />
          ))}
        </div>
      </div>

      {/* ÉTAPE 2 — coordonnées */}
      <form onSubmit={onSubmit} id="inscription" className="mt-12 scroll-mt-24">
        <h3 className="font-serif text-xl font-semibold text-ink">
          2 · Laissez-nous vos coordonnées
        </h3>

        {selectedList.length > 0 ? (
          <>
            <div className="mt-3 flex flex-wrap gap-2">
              {selectedList.map((a) => (
                <span
                  key={a.slug}
                  className="inline-flex items-center gap-2 rounded-full bg-bord px-3 py-1 text-[12.5px] font-medium text-paper"
                >
                  {a.titre}
                  <button
                    type="button"
                    onClick={() => toggle(a.slug)}
                    aria-label={`Retirer ${a.titre}`}
                    className="text-paper/80 hover:text-paper"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <p className="mt-3 text-[15px] font-semibold text-accent">
              Total : {prixAteliers(selectedList.length)} €
              <span className="font-normal text-mut">
                {" "}
                pour {selectedList.length} atelier
                {selectedList.length > 1 ? "s" : ""}
              </span>
            </p>
          </>
        ) : (
          <p className="mt-3 text-[13.5px] text-mut">
            Aucun atelier coché pour l'instant — cochez-en ci-dessus, ou dites-nous
            juste que vous êtes intéressé·e pour une prochaine fois.
          </p>
        )}

        <fieldset className="mt-6 flex flex-col gap-2">
          <legend className="text-sm font-medium text-ink">Votre disponibilité</legend>
          <label className="flex cursor-pointer items-start gap-2.5 text-[14px] text-mut">
            <input
              type="radio"
              name="dispo"
              checked={dispo === "oui"}
              onChange={() => setDispo("oui")}
              className="mt-1 h-4 w-4 accent-bord"
            />
            <span>Je suis disponible sur ces dates — je veux m'inscrire.</span>
          </label>
          <label className="flex cursor-pointer items-start gap-2.5 text-[14px] text-mut">
            <input
              type="radio"
              name="dispo"
              checked={dispo === "non"}
              onChange={() => setDispo("non")}
              className="mt-1 h-4 w-4 accent-bord"
            />
            <span>
              Ces dates ne me conviennent pas, mais ça m'intéresse — prévenez-moi
              des prochaines sessions.
            </span>
          </label>
        </fieldset>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <Field label="Prénom" htmlFor="a-prenom">
            <Input id="a-prenom" value={prenom} onChange={(e) => setPrenom(e.target.value)} required />
          </Field>
          <Field label="Nom" htmlFor="a-nom">
            <Input id="a-nom" value={nom} onChange={(e) => setNom(e.target.value)} required />
          </Field>
          <Field label="E-mail" htmlFor="a-email">
            <Input id="a-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </Field>
          <Field label="Téléphone (obligatoire)" htmlFor="a-tel">
            <Input
              id="a-tel"
              type="tel"
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
              required
              placeholder="0696…"
            />
          </Field>
        </div>

        <div className="mt-6 rounded-xl border border-line bg-paper2 p-5">
          <p className="text-sm font-medium text-ink">Quand peut-on vous rappeler ?</p>
          <p className="mt-0.5 text-[13px] text-mut">
            On vous rappelle sous 48 h pour confirmer votre place.
          </p>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <Field label="Moment préféré" htmlFor="a-moment">
              <select
                id="a-moment"
                value={rappelMoment}
                onChange={(e) => setRappelMoment(e.target.value)}
                className="w-full rounded-lg border border-line bg-paper px-3 py-2 text-[14px] text-ink focus:border-bord focus:outline-none"
              >
                <option>Peu importe</option>
                <option>Matin (8 h – 12 h)</option>
                <option>Midi (12 h – 14 h)</option>
                <option>Après-midi (14 h – 18 h)</option>
                <option>Soir (après 18 h)</option>
              </select>
            </Field>
            <Field label="De préférence par" htmlFor="a-canal">
              <select
                id="a-canal"
                value={rappelCanal}
                onChange={(e) => setRappelCanal(e.target.value)}
                className="w-full rounded-lg border border-line bg-paper px-3 py-2 text-[14px] text-ink focus:border-bord focus:outline-none"
              >
                <option>Appel</option>
                <option>WhatsApp</option>
                <option>SMS</option>
              </select>
            </Field>
          </div>
        </div>

        <div className="mt-6">
          <Field label="Un mot (facultatif)" htmlFor="a-msg">
            <Textarea id="a-msg" value={message} onChange={(e) => setMessage(e.target.value)} />
          </Field>
        </div>
        <div className="mt-6">
          <Checkbox
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            label="J'accepte d'être recontacté·e par DULEME AND CIE au sujet des ateliers."
          />
        </div>

        <div className="mt-7">
          <Button type="submit" disabled={busy || !canSubmit}>
            {busy
              ? "Un instant…"
              : dispo === "non"
                ? "Me tenir informé·e →"
                : "Finaliser mon inscription →"}
          </Button>
          {!canSubmit && (
            <p className="mt-2 text-[12.5px] text-mut">
              {!dispo
                ? "Indiquez votre disponibilité ci-dessus."
                : dispo === "oui" && selected.size === 0
                  ? "Cochez au moins un atelier pour vous inscrire."
                  : !telephone
                    ? "Le téléphone est obligatoire pour qu'on puisse vous rappeler."
                    : "Renseignez prénom, nom, e-mail, téléphone et cochez l'accord."}
            </p>
          )}
        </div>
        <p className="mt-4 text-[12px] text-mut">
          Vos informations servent uniquement à traiter votre demande. Voir notre{" "}
          <a href="/legal/confidentialite" className="underline hover:text-accent">
            politique de confidentialité
          </a>
          .
        </p>
      </form>

      {/* Barre récap flottante */}
      {selected.size > 0 && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center p-4">
          <a
            href="#inscription"
            className="pointer-events-auto flex items-center gap-3 rounded-full bg-bord px-6 py-3 text-[14px] font-semibold text-paper shadow-lift"
          >
            {selected.size} atelier{selected.size > 1 ? "s" : ""} ·{" "}
            {prixAteliers(selected.size)} €
            <span className="rounded-full bg-paper/20 px-3 py-1">Finaliser →</span>
          </a>
        </div>
      )}
    </div>
  );
}
