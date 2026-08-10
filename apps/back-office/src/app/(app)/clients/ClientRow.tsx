"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { CLIENT_STAGES, resolveStage } from "./stages";
import { deleteClientFromList, setClientStatus } from "./actions";

export function ClientRow({
  id,
  name,
  company,
  email,
  status,
}: {
  id: string;
  name: string;
  company: string;
  email: string;
  status: string;
}) {
  const router = useRouter();
  const stage = resolveStage(status);
  const open = () => router.push(`/clients/${id}`);
  const stop = (e: React.MouseEvent) => e.stopPropagation();
  const cell = "cursor-pointer px-4 py-3";

  return (
    <tr className="border-b border-line/70 text-[13.5px] transition-colors last:border-0 hover:bg-paper2">
      <td className={`${cell} font-medium text-accent`} onClick={open}>
        {name}
      </td>
      <td className={cell} onClick={open}>
        {company || "—"}
      </td>
      <td className={`${cell} text-mut`} onClick={open}>
        {stage.type === "client" ? "Client" : "Prospect"}
      </td>

      {/* Statut modifiable directement */}
      <td className="px-4 py-3" onClick={stop}>
        <form action={setClientStatus}>
          <input type="hidden" name="id" value={id} />
          <select
            name="status"
            defaultValue={stage.value}
            onChange={(e) => e.currentTarget.form?.requestSubmit()}
            aria-label="Changer l'étape"
            className={`cursor-pointer rounded-full border-0 py-1 pl-2.5 pr-6 text-[11px] font-semibold focus:outline focus:outline-2 focus:outline-brass ${stage.badge}`}
          >
            {CLIENT_STAGES.map((sg) => (
              <option key={sg.value} value={sg.value}>
                {sg.label}
              </option>
            ))}
          </select>
        </form>
      </td>

      <td className={cell} onClick={open}>
        {email || "—"}
      </td>

      {/* Actions */}
      <td className="px-4 py-3" onClick={stop}>
        <div className="flex items-center justify-end gap-1">
          <Link
            href={`/clients/${id}`}
            title="Modifier la fiche"
            aria-label="Modifier la fiche"
            className="flex h-8 w-8 items-center justify-center rounded-md text-mut transition-colors hover:bg-bord/10 hover:text-accent"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </Link>
          <form action={deleteClientFromList}>
            <input type="hidden" name="id" value={id} />
            <button
              type="submit"
              title="Supprimer la fiche"
              aria-label="Supprimer la fiche"
              onClick={(e) => {
                if (
                  !confirm(
                    `Supprimer la fiche de ${name} ? Cette action est définitive (et efface ses missions et son suivi).`,
                  )
                )
                  e.preventDefault();
              }}
              className="flex h-8 w-8 items-center justify-center rounded-md text-mut transition-colors hover:bg-alert/10 hover:text-alert"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18" />
                <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6M14 11v6" />
              </svg>
            </button>
          </form>
        </div>
      </td>
    </tr>
  );
}
