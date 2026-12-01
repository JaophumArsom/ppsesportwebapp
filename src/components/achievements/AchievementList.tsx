import { AchievementCard } from "@/components/achievements/AchievementCard";
import type { Achievement } from "@/types";
import { cn } from "@/lib/utils";

export function AchievementList({
  achievements,
  compact = false,
  emptyText = "ยังไม่มีข้อมูลผลการแข่งขัน",
  className = "",
}: {
  achievements: Achievement[];
  compact?: boolean;
  emptyText?: string;
  className?: string;
}) {
  if (achievements.length === 0) {
    return (
      <p
        className={cn(
          "rounded-xl border border-dashed border-ink/15 bg-white/60 px-4 py-8 text-center text-[13px] leading-relaxed text-ink-mute",
          className,
        )}
      >
        {emptyText}
      </p>
    );
  }

  return (
    <ul className={cn("space-y-3", className)}>
      {achievements.map((achievement) => (
        <li key={achievement.id}>
          <AchievementCard achievement={achievement} compact={compact} />
        </li>
      ))}
    </ul>
  );
}
