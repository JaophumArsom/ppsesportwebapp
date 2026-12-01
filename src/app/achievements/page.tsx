import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { AchievementsExplorer } from "@/components/achievements/AchievementsExplorer";
import { getAchievements } from "@/lib/collections";
import { yearOf } from "@/lib/utils";

export const metadata: Metadata = {
  title: "ไฮไลต์ผลงาน",
  description: "ไฮไลต์ผลงานและผลการแข่งขันของ PPS Esports ในแต่ละสนาม",
};

export const dynamic = "force-dynamic";

export default async function AchievementsPage() {
  const achievements = await getAchievements();
  const years = Array.from(
    new Set(achievements.map((a) => yearOf(a.date))),
  ).sort((a, b) => b - a);

  const summary = {
    total: achievements.length,
    champions: achievements.filter((a) => a.tier === "champion").length,
    tournaments: new Set(achievements.map((a) => a.tournament)).size,
    years: years.length,
  };

  return (
    <>
      <PageHeader
        eyebrow="ผลการแข่งขัน"
        title={
          <>
            ไฮไลต์{" "}
            <span className="text-gradient-soft">ผลงาน</span>
          </>
        }
        description="ดูว่าทีมไปได้ถึงขั้นไหนในแต่ละแมตช์ — แยกตามสายเกมและปี กดเพื่อย่อหรือขยายรายละเอียด"
        meta={[
          { label: "ผลการแข่งขัน", value: String(summary.total).padStart(2, "0") },
          { label: "แชมป์", value: String(summary.champions).padStart(2, "0") },
          { label: "รายการ", value: String(summary.tournaments).padStart(2, "0") },
        ]}
      />

      <section className="bg-white py-16 lg:py-20">
        <div className="container-page">
          <h2 className="sr-only">ผลการแข่งขันทั้งหมดของ PPS Esports</h2>
          <AchievementsExplorer achievements={achievements} years={years} />
        </div>
      </section>
    </>
  );
}
