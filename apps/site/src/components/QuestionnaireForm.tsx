"use client";

import { useState } from "react";
import { Field, Input, Textarea, Checkbox, Button } from "@duleme/ui";

/**
 * Formulaire de questionnaire générique (candidature, positionnement,
 * satisfaction, inscription atelier). Dégradable : il remercie toujours le
 * visiteur, même si l'envoi côté serveur échoue. Les réponses partent en JSON
 * vers `endpoint` sous la forme { kind, answers }.
 */

export type FieldDef =
  | {
      name: string;
      label: string;
      type: "text" | "email" | "tel";
      required?: boolean;
      placeholder?: string;
    }
  | {
      name: string;
      label: string;
      type: "textarea";
      required?: boolean;
      placeholder?: string;
    }
  | {
      name: string;
      label: string;
      type: "select" | "radio";
      options: string[];
      required?: boolean;
    }
  | { name: string; label: string; type: "rating"; required?: boolean }
  | { name: string; label: string; type: "consent" };

type Values = Record<string, string | boolean>;

export function QuestionnaireForm({
  endpoint,
  kind,
  fields,
  submitLabel = "Envoyer",
  successTitle = "Merci, c'est bien reçu.",
  successText = "Téféry revient vers vous rapidement.",
}: {
  endpoint: string;
  kind: string;
  fields: FieldDef[];
  submitLabel?: string;
  successTitle?: string;
  successText?: string;
}) {
  const [values, setValues] = useState<Values>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (name: string, v: string | boolean) =>
    setValues((prev) => ({ ...prev, [name]: v }));

  function missingRequired(): boolean {
    return fields.some((f) => {
      if (f.type === "consent") return false;
      if (!("required" in f) || !f.required) return false;
      const v = values[f.name];
      return v === undefined || v === "" || v === false;
    });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const answers = fields.map((f) => ({
      question: f.label,
      answer:
        f.type === "consent"
          ? values[f.name]
            ? "Oui"
            : "Non"
          : String(values[f.name] ?? ""),
    }));
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind, answers }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || json.ok === false) throw new Error("not-recorded");
      setDone(true);
    } catch {
      // Jamais de faux « merci » : on prévient et on donne une porte de sortie.
      setError(
        "L'envoi n'a pas abouti. Réessayez dans un instant, ou écrivez-nous directement à contact@dulemeandcie.com.",
      );
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-lg border border-line bg-paper2 p-8">
        <p className="font-serif text-2xl font-semibold text-accent">
          {successTitle}
        </p>
        <p className="mt-3 text-[15px] text-mut">{successText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-7">
      {fields.map((f) => {
        const id = `f-${f.name}`;
        if (f.type === "consent") {
          return (
            <Checkbox
              key={f.name}
              checked={Boolean(values[f.name])}
              onChange={(e) => set(f.name, e.target.checked)}
              label={f.label}
            />
          );
        }
        if (f.type === "textarea") {
          return (
            <Field key={f.name} label={f.label} htmlFor={id}>
              <Textarea
                id={id}
                required={f.required}
                placeholder={f.placeholder}
                value={String(values[f.name] ?? "")}
                onChange={(e) => set(f.name, e.target.value)}
              />
            </Field>
          );
        }
        if (f.type === "select") {
          return (
            <Field key={f.name} label={f.label} htmlFor={id}>
              <select
                id={id}
                required={f.required}
                value={String(values[f.name] ?? "")}
                onChange={(e) => set(f.name, e.target.value)}
                className="w-full rounded border border-line bg-paper2 p-3 text-[15px] text-ink focus:border-bord focus:outline focus:outline-2 focus:outline-brass"
              >
                <option value="" disabled>
                  Choisir…
                </option>
                {f.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </Field>
          );
        }
        if (f.type === "radio") {
          return (
            <fieldset key={f.name} className="flex flex-col gap-3">
              <legend className="font-sans text-sm font-medium text-ink">
                {f.label}
              </legend>
              <div className="flex flex-col gap-2">
                {f.options.map((o) => (
                  <label
                    key={o}
                    className="flex cursor-pointer items-center gap-2.5 text-sm text-mut"
                  >
                    <input
                      type="radio"
                      name={f.name}
                      value={o}
                      required={f.required}
                      checked={values[f.name] === o}
                      onChange={() => set(f.name, o)}
                      className="h-4 w-4 accent-bord"
                    />
                    {o}
                  </label>
                ))}
              </div>
            </fieldset>
          );
        }
        if (f.type === "rating") {
          return (
            <fieldset key={f.name} className="flex flex-col gap-3">
              <legend className="font-sans text-sm font-medium text-ink">
                {f.label}
              </legend>
              <div className="flex gap-2">
                {["1", "2", "3", "4", "5"].map((n) => {
                  const active = values[f.name] === n;
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => set(f.name, n)}
                      aria-pressed={active}
                      className={
                        "h-11 w-11 rounded-md border text-[15px] font-semibold transition-colors " +
                        (active
                          ? "border-bord bg-bord text-paper"
                          : "border-line bg-paper2 text-mut hover:border-bord")
                      }
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
              <p className="text-[12.5px] text-mut">1 = pas du tout · 5 = tout à fait</p>
            </fieldset>
          );
        }
        if (f.type === "text" || f.type === "email" || f.type === "tel") {
          return (
            <Field key={f.name} label={f.label} htmlFor={id}>
              <Input
                id={id}
                type={f.type}
                required={f.required}
                placeholder={f.placeholder}
                value={String(values[f.name] ?? "")}
                onChange={(e) => set(f.name, e.target.value)}
              />
            </Field>
          );
        }
        return null;
      })}

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-bord/40 bg-bord/5 p-4 text-[14px] leading-relaxed text-bord"
        >
          {error}
        </p>
      )}

      <div>
        <Button type="submit" disabled={busy || missingRequired()}>
          {busy ? "Un instant…" : submitLabel}
        </Button>
      </div>
      <p className="text-[12.5px] text-mut">
        Vos informations servent uniquement à traiter votre demande. Voir notre{" "}
        <a href="/legal/confidentialite" className="underline hover:text-accent">
          politique de confidentialité
        </a>
        .
      </p>
    </form>
  );
}
