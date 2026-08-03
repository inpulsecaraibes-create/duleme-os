"use client";

import { useRouter } from "next/navigation";

export function ClientRow({
  id,
  name,
  company,
  typeLabel,
  statusLabel,
  statusBadge,
  email,
}: {
  id: string;
  name: string;
  company: string;
  typeLabel: string;
  statusLabel: string;
  statusBadge: string;
  email: string;
}) {
  const router = useRouter();
  return (
    <tr
      onClick={() => router.push(`/clients/${id}`)}
      className="cursor-pointer border-b border-line/70 text-[13.5px] transition-colors last:border-0 hover:bg-paper2"
    >
      <td className="px-4 py-3 font-medium text-accent">{name}</td>
      <td className="px-4 py-3">{company || "—"}</td>
      <td className="px-4 py-3 text-mut">{typeLabel}</td>
      <td className="px-4 py-3">
        <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusBadge}`}>
          {statusLabel}
        </span>
      </td>
      <td className="px-4 py-3">{email || "—"}</td>
    </tr>
  );
}
