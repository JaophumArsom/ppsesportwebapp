import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { AchievementGroups } from "@/components/achievements/AchievementGroups";
import { getAchievements } from "@/lib/collections";

export async function AchievementsSection() {
  const achievements = await getAchievements();

  return (
    <section className="relative bg-white py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="ผลการแข่งขัน"
            title={
              <>
                ไฮไลต์{" "}
                <span className="text-gradient-soft">ผลงาน</span>
              </>
            }
            description="ดูว่าทีมไปได้ถึงขั้นไหนในแต่ละแมตช์ — แยกตาม RoV และ Free Fire กดเพื่อย่อ/ขยายรายละเอียด"
            action={
              <Link
                href="/achievements"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-ink-soft"
              >
                ดูผลงานทั้งหมด
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/12 bg-white transition-all duration-300 group-hover:border-ink/25 group-hover:bg-gradient-to-br group-hover:from-pink-soft group-hover:to-sky-soft">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            }
          />
        </Reveal>

        <Reveal delay={0.06}>
          <AchievementGroups achievements={achievements} limitPerGame={3} />
        </Reveal>
      </div>
    </section>
  );
}
