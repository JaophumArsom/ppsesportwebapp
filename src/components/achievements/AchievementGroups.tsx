import { AchievementList } from "@/components/achievements/AchievementList";
import type { Achievement, GameId } from "@/types";
import { cn } from "@/lib/utils";

const gameGroups: {
  id: GameId;
  label: string;
  fullName: string;
  accent: string;
}[] = [
  {
    id: "rov",
    label: "RoV",
    fullName: "ARENA OF VALOR",
    accent: "bg-pink-soft text-[#A8447A]",
  },
  {
    id: "freefire",
    label: "Free Fire",
    fullName: "FREE FIRE",
    accent: "bg-sky-soft text-[#1B6E96]",
  },
];

export function AchievementGroups({
  achievements,
  games,
  limitPerGame,
  className = "",
}: {
  achievements: Achievement[];
  games?: GameId[];
  limitPerGame?: number;
  className?: string;
}) {
  const visibleGroups = games
    ? gameGroups.filter((group) => games.includes(group.id))
    : gameGroups;

  return (
    <div className={cn("grid gap-6 lg:grid-cols-2", className)}>
      {visibleGroups.map((group) => {
        const items = achievements
          .filter((achievement) => achievement.game === group.id)
          .slice(0, limitPerGame);

        return (
          <section
            key={group.id}
            aria-labelledby={`achievements-${group.id}`}
            className="rounded-2xl border border-ink/[0.08] bg-sky-soft/25 p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[11px] font-extrabold uppercase tracking-[0.06em]",
                    group.accent,
                  )}
                >
                  {group.label === "RoV" ? "RV" : "FF"}
                </span>
                <div>
                  <h3
                    id={`achievements-${group.id}`}
                    className="font-display text-base font-bold text-ink"
                  >
                    {group.label}
                  </h3>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-mute">
                    {group.fullName}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-ink-mute ring-1 ring-ink/[0.06]">
                {items.length} รายการ
              </span>
            </div>

            <AchievementList
              className="mt-4"
              achievements={items}
              compact
              emptyText={`ยังไม่มีผลการแข่งขันในหมวด ${group.label}`}
            />
          </section>
        );
      })}
    </div>
  );
}
