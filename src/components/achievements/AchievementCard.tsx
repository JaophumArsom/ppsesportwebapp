"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { scopeLabel, tierMeta } from "@/data/achievement-meta";
import type { Achievement } from "@/types";
import { cn, formatDate } from "@/lib/utils";

export function AchievementCard({
  achievement,
  className = "",
  compact = false,
}: {
  achievement: Achievement;
  className?: string;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const tier = tierMeta[achievement.tier];

  return (
    <article
      className={cn(
        "overflow-hidden rounded-xl border border-ink/[0.08] bg-white shadow-soft transition-colors duration-300 hover:border-ink/15",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-3 sm:flex-row sm:gap-5",
          compact ? "p-4" : "p-5",
        )}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ring-1",
                achievement.game === "rov"
                  ? "bg-pink-soft text-[#A8447A] ring-pink/50"
                  : "bg-sky-soft text-[#1B6E96] ring-sky/60",
              )}
            >
              {achievement.game === "rov" ? "RoV" : "Free Fire"}
            </span>
            <span className="rounded-full bg-ink/[0.05] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-mute">
              {scopeLabel[achievement.scope]}
            </span>
          </div>

          <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-mute">
            ชื่อรายการ
          </p>
          <h4 className="mt-0.5 font-display text-[15px] font-bold leading-snug text-ink">
            {achievement.tournament}
          </h4>

          <p className="mt-2 text-[12px] text-ink-mute">
            วันที่{" "}
            <time
              dateTime={achievement.date}
              className="font-semibold text-ink-soft"
            >
              {formatDate(achievement.date)}
            </time>
          </p>
        </div>

        <div className="shrink-0 border-t border-ink/[0.07] pt-3 sm:w-44 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-mute">
            ผลการแข่งขัน
          </p>
          <p className="mt-1.5 font-display text-[15px] font-extrabold leading-snug text-ink">
            {achievement.rank}
          </p>
          <span
            className={cn(
              "mt-2 inline-flex max-w-full flex-wrap rounded-full px-2.5 py-1 text-left text-[10px] font-bold leading-tight tracking-[0.06em] ring-1",
              tier.className,
            )}
          >
            {tier.label}
          </span>
        </div>
      </div>

      <div
        id={detailsId}
        hidden={!open}
        className="border-t border-ink/[0.07] bg-ink/[0.015] px-4 py-4 sm:px-5"
      >
        <dl className="grid gap-3 sm:grid-cols-2">
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-mute">
              ทีมที่เข้าร่วม
            </dt>
            <dd className="mt-0.5 text-[13px] font-semibold text-ink">
              {achievement.teamName}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-mute">
              ระดับการแข่งขัน
            </dt>
            <dd className="mt-0.5 text-[13px] font-semibold text-ink">
              {scopeLabel[achievement.scope]}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-mute">
              หมวดเกม
            </dt>
            <dd className="mt-0.5 text-[13px] font-semibold text-ink">
              {achievement.game === "rov" ? "RoV" : "Free Fire"}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-mute">
              ประเภทผลลัพธ์
            </dt>
            <dd className="mt-0.5 text-[13px] font-semibold text-ink">
              {tier.label}
            </dd>
          </div>
        </dl>

        {achievement.note ? (
          <p className="mt-3 border-t border-ink/[0.07] pt-3 text-[12px] leading-relaxed text-ink-soft">
            {achievement.note}
          </p>
        ) : null}
      </div>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={detailsId}
        className="flex w-full items-center justify-center gap-1.5 border-t border-ink/[0.07] px-4 py-2.5 text-[12px] font-semibold text-ink-mute transition-colors hover:bg-ink/[0.03] hover:text-ink"
      >
        {open ? "ย่อข้อมูลผลการแข่งขัน" : "แสดงข้อมูลผลการแข่งขัน"}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-300",
            open && "rotate-180",
          )}
        />
      </button>
    </article>
  );
}
