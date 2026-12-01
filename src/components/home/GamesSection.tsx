import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { GameLogo } from "@/components/games/GameLogo";

import { getGames, getMembers } from "@/lib/collections";
import { cn } from "@/lib/utils";

export async function GamesSection() {
  const allMembers = await getMembers();
  const games = await getGames();

  return (
    <section
      id="games"
      className="relative overflow-hidden bg-sky-soft/45 py-20 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-dot-grid opacity-30 [mask-image:radial-gradient(60%_50%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="ARENA / สายเกม"
            title={
              <>
                สนามที่เรา <span className="text-gradient-soft">ลงแข่ง</span>
              </>
            }
            description="แต่ละสนามมาพร้อมทีม นักกีฬา และมาตรฐานการซ้อมที่ชัดเจน"
            action={
              <Link
                href="/games"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-ink-soft"
              >
                ดูทุกสนาม
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/12 bg-white transition-all duration-300 group-hover:border-ink/25 group-hover:bg-gradient-to-br group-hover:from-pink-soft group-hover:to-sky-soft">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            }
          />
        </Reveal>

        {/* ------------------------------- Games ------------------------------- */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {games.map((game, index) => {
            const roster = allMembers.filter((member) => member.game === game.slug);
            const isPink = game.accent === "pink";

            return (
              <Reveal key={game.slug} delay={index * 0.1} amount={0.15}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/[0.08] bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-ink/15 hover:shadow-lift">
                  <div
                    className={cn(
                      "h-1 w-full",
                      isPink
                        ? "bg-gradient-to-r from-pink to-[#E07BAE]"
                        : "bg-gradient-to-r from-sky to-[#2E9BD1]",
                    )}
                    aria-hidden="true"
                  />

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <header className="flex items-start gap-4">
                      <GameLogo game={game} size="lg" />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={cn(
                              "rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em]",
                              isPink
                                ? "bg-pink-soft text-[#A8447A]"
                                : "bg-sky-soft text-[#1B6E96]",
                            )}
                          >
                            {game.code}
                          </span>
                          <span className="text-[11px] font-semibold text-ink-mute">
                            {game.fullName}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-xl font-extrabold leading-tight text-ink sm:text-2xl">
                          {game.name}
                        </h3>
                        <p className="mt-1 text-[13px] font-medium text-ink-mute">
                          {game.tagline}
                        </p>
                      </div>
                    </header>

                    <div className="mt-6 border-t border-ink/[0.07] pt-5">
                      <p className="text-[13px] leading-relaxed text-ink-mute">
                        {game.description}
                      </p>
                    </div>

                    <div className="mt-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-mute">
                        บทบาทในทีม
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {game.roles.map((role) => (
                          <span
                            key={role}
                            className="rounded-lg bg-ink/[0.045] px-2.5 py-1 text-[11px] font-semibold text-ink-soft"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-ink/[0.07] pt-5">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                            isPink
                              ? "bg-pink-soft text-[#A8447A]"
                              : "bg-sky-soft text-[#1B6E96]",
                          )}
                        >
                          <Users className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-mute">
                            นักกีฬาในทีม
                          </p>
                          <p className="mt-0.5 text-sm font-bold text-ink">
                            {roster.length} คน
                          </p>
                        </div>
                      </div>

                      <Link
                        href={`/games/${game.slug}`}
                        className="group/btn inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1b3767]"
                      >
                        ดูรายละเอียดสายเกม
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* ---------------------------- มาตรฐานทีม ---------------------------- */}
        <Reveal>
          <div className="mt-16">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-mute">
              มาตรฐานการพัฒนา
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-ink">
              สิ่งที่เรายึดถือในทุกสนาม
            </h3>
          </div>
        </Reveal>

        <RevealGroup className="mt-5 grid gap-4 sm:grid-cols-3" stagger={0.08}>
          {[
            {
              title: "ซ้อมเป็นระบบ",
              desc: "ตารางซ้อมประจำสัปดาห์และรีวิวหลังการแข่งขัน",
            },
            {
              title: "พัฒนานักกีฬา",
              desc: "เส้นทางจากทีมสำรองสู่ตัวหลักอย่างชัดเจน",
            },
            {
              title: "ภูมิใจในโรงเรียน",
              desc: "ทุกการลงสนามภายใต้ชื่อโรงเรียนพิจิตรพิทยาคม",
            },
          ].map((item) => (
            <RevealItem key={item.title}>
              <div className="h-full rounded-2xl border border-ink/[0.07] bg-white/80 p-5 backdrop-blur">
                <h4 className="font-display text-[15px] font-bold text-ink">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-mute">
                  {item.desc}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
