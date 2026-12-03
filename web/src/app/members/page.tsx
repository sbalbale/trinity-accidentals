import { getMembers, Member } from "@/lib/sanity";
import MemberGrid from "@/components/MemberGrid";
import { PageHeader } from "@/components/accidental";

export const revalidate = 60;

const PART_ORDER = ["Tenor 1", "Tenor 2", "Baritone", "Bass"];

export default async function MembersPage() {
  let members: Member[] = [];
  let failed = false;
  try {
    members = await getMembers();
  } catch (e) {
    failed = true;
    console.error("Error fetching members:", e);
  }

  const parts = PART_ORDER.map((part) => ({
    part,
    count: members.filter((m) => m.voicePart === part).length,
  })).filter((p) => p.count > 0);

  return (
    <main className="flex-grow">
      <PageHeader
        title="The current group"
        lead="Seniors to first-years, tenor to bass. Open a profile to read more about each singer."
        meta={
          parts.length > 0
            ? parts.map((p) => `${p.count} ${p.part}`).join(" · ")
            : undefined
        }
      />

      <section className="mx-auto w-full max-w-6xl px-6 pb-24 md:px-8">
        {(failed || members.length === 0) && (
          <p className="rounded-xl border border-hairline bg-ink-850 px-6 py-5 text-paper-2">
            The member list is being updated. Check back soon.
          </p>
        )}
        <MemberGrid members={members} />
      </section>
    </main>
  );
}
