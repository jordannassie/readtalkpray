import Link from "next/link";
import type { PublicGroup } from "@/lib/groups/types";
import { cityState, meetingWhen } from "@/lib/groups/types";
import { groupPublicPath } from "@/lib/groups/slug";

export function LiveGroupsList({
  groups,
  emptyTitle,
  emptyBody,
}: {
  groups: PublicGroup[];
  emptyTitle: string;
  emptyBody: string;
}) {
  if (!groups.length) {
    return (
      <div className="rounded-[28px] border border-dashed border-[#cfe0f5] bg-[#f8fbff] p-6">
        <p className="text-lg font-semibold tracking-tight text-[#142033]">{emptyTitle}</p>
        <p className="mt-2 text-sm leading-relaxed text-[#52627a]">{emptyBody}</p>
      </div>
    );
  }

  return (
    <ul className="grid gap-3">
      {groups.map((group) => (
        <li key={group.id}>
          <Link
            href={groupPublicPath(group)}
            className="flex flex-col gap-1 rounded-[24px] border border-[#e6ebf2] bg-white p-5 transition hover:border-[#1976F3] sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-lg font-semibold tracking-tight text-[#142033]">{group.name}</p>
              <p className="mt-1 text-sm text-[#52627a]">
                {[cityState(group), meetingWhen(group)].filter(Boolean).join(" · ")}
              </p>
            </div>
            <span className="text-sm font-semibold text-[#1976F3]">{group.is_demo ? "Preview →" : "View group →"}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
