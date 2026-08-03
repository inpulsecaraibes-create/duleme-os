"use client";

import { useRouter } from "next/navigation";

export function LeadRow({
  id,
  name,
  situation,
  statusLabel,
  statusBadge,
  when,
  email,
}: {
  id: string;
  name: string;
  situation: string;
  statusLabel: string;
  statusBadge: string;
  when: string;
  email: string;
}) {
  const router = useRouter();
  return (
    <tr
      onClick={() => router.push(`/premier-regard/${id}`)}
      className="cursor-pointer border-b border-line/70 text-[13.5px] transition-colors last:border-0 hover:bg-paper2"
    >
      <td className="px-4 py-3 font-medium text-accent">{name}</td>
      <td className="px-4 py-3 text-mut">{situation || "—"}</td>
      <td className="px-4 py-3">
        <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusBadge}`}>
          {statusLabel}
        </span>
      </td>
      <td className="px-4 py-3 text-mut">{when}</td>
      <td className="px-4 py-3">{email || "—"}</td>
    </tr>
  );
}
