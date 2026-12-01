import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { MembersExplorer } from "@/components/members/MembersExplorer";
import { memberCategories } from "@/data/member-meta";
import { getMembers } from "@/lib/collections";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Lineup ทีม",
  description: `Lineup นักกีฬา โค้ช และสตาฟฟ์ ${site.name}`,
};

export const dynamic = "force-dynamic";

export default async function MembersPage() {
  const members = await getMembers();

  return (
    <>
      <PageHeader
        eyebrow="ทีม PPS ESPORTS"
        title={
          <>
            Lineup{" "}
            <span className="text-gradient-soft">ของเรา</span>
          </>
        }
        description="ทุกคนในสังกัด — นักกีฬา โค้ช และสตาฟฟ์"
        meta={[
          { label: "คนใน Lineup", value: String(members.length).padStart(2, "0") },
          {
            label: "กลุ่มงาน",
            value: String(memberCategories.length).padStart(2, "0"),
          },
        ]}
      />

      <section className="bg-white py-16 lg:py-20">
        <div className="container-page">
          <h2 className="sr-only">Lineup ทั้งหมดของ PPS Esports</h2>
          <Suspense
            fallback={
              <div className="h-72 animate-pulse rounded-2xl bg-sky-soft/60" />
            }
          >
            <MembersExplorer members={members} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
