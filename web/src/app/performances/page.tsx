import { getPerformances, Performance, urlFor } from "@/lib/sanity";

import BookingForm from "@/components/BookingForm";
import { PortableText } from "@portabletext/react";
import Image from "next/image";
import { MapPin, ArrowUpRight } from "lucide-react";
import { PageHeader, Sharp } from "@/components/accidental";

export const revalidate = 60;

const TZ = "America/New_York";

function formatParts(iso: string) {
  const d = new Date(iso);
  return {
    month: d.toLocaleDateString("en-US", { timeZone: TZ, month: "short" }),
    day: d.toLocaleDateString("en-US", { timeZone: TZ, day: "numeric" }),
    year: d.toLocaleDateString("en-US", { timeZone: TZ, year: "numeric" }),
    weekday: d.toLocaleDateString("en-US", { timeZone: TZ, weekday: "short" }),
    time: d
      .toLocaleTimeString("en-US", {
        timeZone: TZ,
        hour: "numeric",
        minute: "2-digit",
      })
      .toLowerCase(),
  };
}

function PerformanceRow({
  perf,
  isNext,
}: {
  perf: Performance;
  isNext?: boolean;
}) {
  const date = formatParts(perf.date);

  return (
    <li className="border-b border-hairline last:border-0">
      <article className="grid grid-cols-[64px_1fr] gap-x-5 gap-y-4 py-8 md:grid-cols-[96px_1fr_200px] md:gap-x-8">
        {/* Date block */}
        <div className="pt-1">
          <p className="font-mono text-xs text-paper-3">
            {date.weekday} · {date.year}
          </p>
          <p className="mt-1 font-serif text-3xl leading-none tabular-nums text-paper">
            {date.month} {date.day}
          </p>
          <p className="mt-2 font-mono text-xs text-paper-3">{date.time}</p>
        </div>

        <div className="min-w-0">
          {isNext && (
            <p className="mb-2 flex items-center gap-2 text-sm text-gold-ink">
              <Sharp className="h-[12px] w-[9px]" />
              Next up
            </p>
          )}
          <h3 className="text-2xl leading-8">{perf.title}</h3>
          {perf.location && (
            <p className="mt-1 flex items-center gap-2 text-paper-2">
              <MapPin
                className="h-4 w-4 shrink-0 text-paper-3"
                strokeWidth={1.5}
              />
              {perf.location}
            </p>
          )}
          {perf.description && (
            <div className="mt-3 max-w-xl leading-7 text-paper-2 [&_p]:mb-0">
              <PortableText value={perf.description} />
            </div>
          )}
          {perf.recordingUrl && (
            <a
              href={perf.recordingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-9 items-center gap-1 rounded-md text-[15px] text-paper transition-colors duration-150 hover:text-gold-ink"
            >
              Watch the recording
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
          )}
        </div>

        {perf.image && (
          <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-xl border border-hairline bg-ink-850 md:col-span-1">
            <Image
              src={urlFor(perf.image).width(600).url()}
              alt={perf.title}
              fill
              sizes="(min-width: 768px) 200px, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </article>
    </li>
  );
}

function splitByDate(performances: Performance[]) {
  const now = Date.now();
  return {
    upcoming: performances
      .filter((p) => new Date(p.date).getTime() >= now)
      .sort((a, b) => +new Date(a.date) - +new Date(b.date)),
    past: performances
      .filter((p) => new Date(p.date).getTime() < now)
      .sort((a, b) => +new Date(b.date) - +new Date(a.date)),
  };
}

export default async function PerformancesPage() {
  let performances: Performance[] = [];
  let failed = false;

  try {
    performances = await getPerformances();
  } catch (e) {
    failed = true;
    console.error("Error fetching performances:", e);
  }

  const { upcoming, past } = splitByDate(performances);

  return (
    <main className="flex-grow">
      <PageHeader
        title="Performances"
        lead="Concerts in the Chapel, shows with visiting groups and events around campus."
      />

      <section className="mx-auto w-full max-w-6xl px-6 pb-20 md:px-8">
        <h2 className="border-b border-hairline-strong pb-3 text-2xl">
          Upcoming
        </h2>
        {upcoming.length > 0 ? (
          <ol>
            {upcoming.map((perf, i) => (
              <PerformanceRow key={perf._id} perf={perf} isNext={i === 0} />
            ))}
          </ol>
        ) : (
          <p className="py-8 text-paper-2">
            {failed
              ? "The calendar is being updated. Check back soon."
              : "Nothing on the calendar right now. New dates are announced on Instagram."}
          </p>
        )}

        {past.length > 0 && (
          <>
            <h2 className="mt-16 border-b border-hairline-strong pb-3 text-2xl">
              Past
            </h2>
            <ol className="[&_article]:opacity-80">
              {past.map((perf) => (
                <PerformanceRow key={perf._id} perf={perf} />
              ))}
            </ol>
          </>
        )}
      </section>

      {/* Booking */}
      <section id="book" className="border-t border-hairline bg-ink-950">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 md:grid-cols-[5fr_7fr] md:gap-16 md:px-8 md:py-24">
          <div>
            <h2 className="text-3xl leading-[1.15] tracking-[-0.02em] md:text-4xl">
              Hire us
            </h2>
            <p className="mt-4 max-w-sm leading-7 text-paper-2">
              Weddings, alumni events, parties and concerts. Tell us about the
              event and we&apos;ll get back to you by email.
            </p>
          </div>
          <BookingForm />
        </div>
      </section>
    </main>
  );
}
