"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { client, eq, getDb, premierRegard } from "@duleme/database";
import { ensureClientTree, isGoogleConfigured } from "@duleme/connectors";

function s(fd: FormData, k: string): string {
  return String(fd.get(k) ?? "").trim();
}

/** Met à jour le statut du pipeline et les notes de suivi d'un lead. */
export async function updateLead(formData: FormData) {
  const id = s(formData, "id");
  if (!id) return;
  await getDb()
    .update(premierRegard)
    .set({
      status: s(formData, "status") || "nouveau",
      notes: s(formData, "notes") || null,
      updatedAt: new Date(),
    })
    .where(eq(premierRegard.id, id));
  revalidatePath(`/premier-regard/${id}`);
  revalidatePath("/premier-regard");
}

export async function deleteLead(formData: FormData) {
  const id = s(formData, "id");
  if (!id) return;
  await getDb().delete(premierRegard).where(eq(premierRegard.id, id));
  revalidatePath("/premier-regard");
  redirect("/premier-regard");
}

/** Convertit un lead en fiche client (prospect) et le marque « converti ». */
export async function convertLeadToClient(formData: FormData) {
  const id = s(formData, "id");
  if (!id) return;
  const [lead] = await getDb()
    .select()
    .from(premierRegard)
    .where(eq(premierRegard.id, id))
    .limit(1);
  if (!lead) return;

  const name =
    [lead.firstName, lead.lastName].filter(Boolean).join(" ").trim() ||
    "Client sans nom";
  const noteParts: string[] = [];
  if (lead.metier) noteParts.push(`Métier : ${lead.metier}`);
  if (lead.situation) noteParts.push(`Situation : ${lead.situation}`);
  if (lead.openText) noteParts.push(`Verbatim : ${lead.openText}`);

  const [created] = await getDb()
    .insert(client)
    .values({
      name,
      email: lead.email || null,
      status: "prospect",
      type: "prospect",
      source: "premier-regard",
      notes: noteParts.join("\n") || null,
    })
    .returning({ id: client.id });

  if (created && isGoogleConfigured()) {
    try {
      const tree = await ensureClientTree(name);
      if (tree) {
        await getDb()
          .update(client)
          .set({ driveFolderUrl: tree.url, updatedAt: new Date() })
          .where(eq(client.id, created.id));
      }
    } catch (e) {
      console.error("[premier-regard] provision Drive échouée (ignorée)", e);
    }
  }

  await getDb()
    .update(premierRegard)
    .set({ status: "converti", updatedAt: new Date() })
    .where(eq(premierRegard.id, id));

  revalidatePath("/premier-regard");
  revalidatePath("/clients");
  if (created) redirect(`/clients/${created.id}`);
}
