import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import { getHomePage, getPerformances, Performance, urlFor } from "@/lib/sanity";
import { PortableText } from "@portabletext/react";
import { portableTextComponents } from "@/components/portable-text";

export const revalidate = 60;

const FOUNDED = 1993;

const TZ = "America/New_York";

/** The next show if there is one, otherwise the most recent */
function pickPerformance(list: Performance[]) {
  const now = Date.now();
  const upcoming = list
    .filter((p) => new Date(p.date).getTime() >= now)
    .sort((a, b) => +new Date(a.date) - +new Date(b.date));
  if (upcoming.length) return { perf: upcoming[0], label: "Next up" };
  const past = [...list].sort((a, b) => +new Date(b.date) - +new Date(a.date));
  return past.length ? { perf: past[0], label: "Most recent" } : null;
}

function PerformanceCard({ perf, label }: { perf: Performance; label: string }) {
  const d = new Date(perf.date);
  const f = (o: Intl.DateTimeFormatOptions) =>
    d.toLocaleString("en-US", { timeZone: TZ, ...o });
  return (
    <div className="rounded-2xl border border-hairline bg-ink-850 p-6">
      <p className="font-mono text-xs text-paper-3">{label}</p>
      <div className="mt-4 grid grid-cols-[72px_1fr] gap-5 md:grid-cols-[96px_1fr] md:gap-8">
        <div>
          <p className="font-mono text-xs text-paper-3">
            {f({ weekday: "short" })} · {f({ year: "numeric" })}
          </p>
          <p className="mt-1 font-serif text-3xl leading-none tabular-nums">
            {f({ month: "short" })} {f({ day: "numeric" })}
          </p>
          <p className="mt-2 font-mono text-xs text-paper-3">
            {d
              .toLocaleTimeString("en-US", {
                timeZone: TZ,
                hour: "numeric",
                minute: "2-digit",
              })
              .toLowerCase()}
          </p>
        </div>
        <div>
          <h3 className="text-2xl leading-8">{perf.title}</h3>
          {perf.location && <p className="mt-1 text-paper-2">{perf.location}</p>}
        </div>
      </div>
    </div>
  );
}

export default async function Home() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let homeContent: any = {
    heroTitle: "The Trinity College Accidentals",
    heroSubtitle: null,
    featuredTitle: "Hear us live",
    featuredDescription: null,
    heroImage: null,
    featuredImage: null,
  };

  let performances: Performance[] = [];
  try {
    performances = await getPerformances();
  } catch (e) {
    console.error("Error fetching performances:", e);
  }
  const featuredPerf = pickPerformance(performances);

  try {
    const fetchedHome = await getHomePage();
    if (fetchedHome) {
      homeContent = { ...homeContent, ...fetchedHome };
    }
  } catch (e) {
    console.error("Error fetching content:", e);
  }

  const seasons = new Date().getFullYear() - FOUNDED;
  // The hero carries the photo. If only a featured image is set in the CMS,
  // it moves up to the hero instead of appearing twice.
  const heroSource = homeContent.heroImage || homeContent.featuredImage;
  const heroUrl = heroSource
    ? urlFor(heroSource).width(2400).quality(80).url()
    : null;
  const featuredUrl =
    homeContent.heroImage && homeContent.featuredImage
      ? urlFor(homeContent.featuredImage).width(1400).quality(80).url()
      : null;

  return (
    <main className="flex-grow">
      {/* Hero: the group itself is the visual */}
      <section
        className={`relative isolate flex items-end overflow-hidden ${heroUrl ? "min-h-[calc(100svh-4rem)]" : "min-h-[70svh]"}`}
      >
        {heroUrl && (
          <>
            <Image
              src={heroUrl}
              alt="The Accidentals performing"
              fill
              priority
              sizes="100vw"
              className="-z-20 object-cover object-center"
            />
            {/* Fade the photo into the page ink so the text sits on calm space */}
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--ink-900)_8%,rgb(11_16_27/0.72)_45%,rgb(11_16_27/0.25)_100%)] md:bg-[linear-gradient(to_right,rgb(11_16_27/0.92)_0%,rgb(11_16_27/0.6)_45%,rgb(11_16_27/0.1)_100%)]"
            />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-[linear-gradient(to_top,var(--ink-900),transparent)]"
            />
          </>
        )}

        <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-32 md:px-8 md:pb-24">
          <div className="max-w-2xl">
            <p className="rise-in mb-6 font-mono text-xs text-paper-2">
              Trinity College · Hartford, Connecticut · Est. {FOUNDED}
            </p>
            <h1 className="rise-in text-[44px] leading-[1.04] tracking-[-0.03em] md:text-7xl">
              {homeContent.heroTitle}
            </h1>
            <div className="rise-in-2 mt-6 max-w-xl text-lg leading-7 text-paper-2 md:text-xl md:leading-8 [&_p]:mb-0">
              {homeContent.heroSubtitle ? (
                <PortableText
                  value={homeContent.heroSubtitle}
                  components={portableTextComponents}
                />
              ) : (
                <p>
                  Trinity&apos;s all-male a cappella group, singing member
                  arrangements and alumni classics in the Chapel and wherever
                  you&apos;ll have us.
                </p>
              )}
            </div>
            <div className="rise-in-3 mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/contact">Book the Accidentals</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/repertoire">See the repertoire</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Since 1993 */}
      <section className="border-y border-hairline bg-ink-950">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-12 md:grid-cols-[auto_1fr] md:items-center md:gap-16 md:px-8">
          <p className="font-serif text-6xl leading-none tracking-[-0.03em] text-paper tabular-nums md:text-7xl">
            {FOUNDED}
          </p>
          <p className="max-w-lg text-paper-2">
            The year the first Accidentals sang together. {seasons} seasons
            later, the classics the alumni arranged are still in the set, next
            to new arrangements every semester.
          </p>
        </div>
      </section>

      {/* Featured: performances */}
      <section className="mx-auto w-full max-w-6xl px-6 py-20 md:px-8 md:py-28">
        <div
          className="grid items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-16"
        >
          <div>
            <h2 className="text-3xl leading-[1.15] tracking-[-0.02em] md:text-4xl">
              {homeContent.featuredTitle}
            </h2>
            <div className="mt-4 leading-7 text-paper-2 [&_p:last-child]:mb-0">
              {homeContent.featuredDescription ? (
                <PortableText
                  value={homeContent.featuredDescription}
                  components={portableTextComponents}
                />
              ) : (
                <p>
                  From end-of-semester concerts in the Chapel to joint shows
                  with visiting groups, there is usually something on the
                  calendar. We also sing at weddings, alumni events and
                  parties.
                </p>
              )}
            </div>
            <Link
              href="/performances"
              className="group mt-8 inline-flex h-10 items-center gap-2 rounded-md text-[15px] text-paper transition-colors duration-150 hover:text-gold-ink"
            >
              Upcoming performances
              <ArrowRight
                className="h-4 w-4 text-paper-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-gold-ink"
                strokeWidth={1.5}
              />
            </Link>
          </div>

          {featuredUrl ? (
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-hairline bg-ink-850">
              <Image
                src={featuredUrl}
                alt="The Accidentals in concert"
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
          ) : (
            featuredPerf && (
              <PerformanceCard
                perf={featuredPerf.perf}
                label={featuredPerf.label}
              />
            )
          )}
        </div>
      </section>
    </main>
  );
}
