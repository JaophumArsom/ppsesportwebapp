import Link from "next/link";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { MemberCard } from "@/components/members/MemberCard";
import { memberCategories } from "@/data/member-meta";
import { getMembers } from "@/lib/collections";

export async function MembersSection() {
  const members = await getMembers();

  return (
    <section className="relative overflow-hidden bg-sky-soft/45 py-20 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-dot-grid opacity-25 [mask-image:radial-gradient(60%_50%_at_50%_100%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="ทีม PPS ESPORTS"
            title={
              <>
                Lineup{" "}
                <span className="text-gradient-soft">ของเรา</span>
              </>
            }
            description="นักกีฬา โค้ช และสตาฟฟ์ที่อยู่เบื้องหลังทุกแมตช์"
          />
        </Reveal>

        {/* Category summary */}
        <RevealGroup className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
          {memberCategories.map((category) => {
            const count = members.filter(
              (member) => member.category === category.id,
            ).length;
            return (
              <RevealItem key={category.id}>
                <Link
                  href={`/members?category=${category.id}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-ink/[0.07] bg-white/85 px-5 py-4 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/15 hover:shadow-soft"
                >
                  <span className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-pink-soft to-sky-soft text-[11px] font-extrabold tracking-tight text-ink ring-1 ring-ink/[0.06]">
                      {category.short}
                    </span>
                    <span className="text-sm font-semibold text-ink">
                      {category.label}
                    </span>
                  </span>
                  <span className="font-display text-lg font-extrabold text-ink-mute transition-colors group-hover:text-ink">
                    {String(count).padStart(2, "0")}
                  </span>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <RevealGroup className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
          {members.map((member) => (
            <RevealItem key={member.slug}>
              <MemberCard member={member} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
