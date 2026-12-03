import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Crest } from "@/components/crest";

import {
  getHomePage,
  getPerformances,
  Performance,
  urlFor,
} from "@/lib/sanity";
import { PortableText } from "@portabletext/react";
import { portableTextComponents } from "@/components/portable-text";

export const revalidate = 60;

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

function formatShow(iso: string) {
  const d = new Date(iso);
  return {
    day: d.toLocaleDateString("en-US", {
      timeZone: TZ,
      month: "short",
      day: "numeric",
    }),
    time: d
      .toLocaleTimeString("en-US", {
        timeZone: TZ,
        hour: "numeric",
        minute: "2-digit",
      })
      .toLowerCase(),
  };
}

export default async function Home() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let homeContent: any = {
    heroTitle: "All-male a cappella at Trinity since 1993",
    heroSubtitle: null,
    featuredTitle: "Hear us live",
    featuredDescription: null,
    featuredImage: null,
  };

  let performances: Performance[] = [];
  try {
    performances = await getPerformances();
  } catch (e) {
    console.error("Error fetching performances:", e);
  }
  const show = pickPerformance(performances);

  try {
    const fetchedHome = await getHomePage();
    if (fetchedHome) {
      homeContent = { ...homeContent, ...fetchedHome };
    }
  } catch (e) {
    console.error("Error fetching content:", e);
  }

  // A photo is optional; the crest carries the hero
  const photo = homeContent.featuredImage || homeContent.heroImage;
  const photoUrl = photo ? urlFor(photo).width(1400).quality(80).url() : null;
  const when = show ? formatShow(show.perf.date) : null;

  return (
    <main className="flex-grow">
      {/* Hero: the crest on its maroon field, the same in both themes */}
      <section className="bg-oxblood text-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-6 pb-20 pt-10 text-center md:px-8 md:pb-28 md:pt-14">
          <Crest
            className="rise-in aspect-[890/740] w-[min(68vw,320px)] text-cream"
            title="The Accidentals crest: two eighth notes forming an A, with 19 93"
          />
          <p className="rise-in mt-6 font-mono text-xs text-cream-3">
            Trinity College · Hartford, Connecticut
          </p>
          <h1 className="rise-in-2 mt-5 max-w-[15ch] text-[40px] leading-[1.02] tracking-[-0.01em] text-cream md:text-[64px]">
            {homeContent.heroTitle}
          </h1>
          <div className="rise-in-2 mx-auto mt-5 max-w-[30rem] text-[17px] leading-7 text-cream-2 md:text-[19px] md:leading-8 [&_p]:mb-0">
            {homeContent.heroSubtitle ? (
              <PortableText
                value={homeContent.heroSubtitle}
                components={portableTextComponents}
              />
            ) : (
              <p>
                Member arrangements and alumni classics, in the Chapel and
                wherever you&apos;ll have us.
              </p>
            )}
          </div>
          <div className="rise-in-3 mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="gold">
              <Link href="/contact">Book the Accidentals</Link>
            </Button>
            <Button asChild size="lg" variant="onMaroon">
              <Link href="/repertoire">See the repertoire</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Next or most recent show: the hero hands over to the paper */}
      {show && when && (
        <section
          aria-label={show.label}
          className="border-b border-hairline bg-deep"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-6 gap-y-2 px-6 py-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center md:grid-cols-[auto_minmax(0,1fr)_auto] md:px-8">
            <div className="flex items-baseline gap-3">
              <p className="font-mono text-xs text-fg-3">{show.label}</p>
              <p className="font-serif text-[34px] font-semibold leading-none tabular-nums">
                {when.day}
              </p>
            </div>
            <div className="min-w-0">
              <h2 className="text-[22px] leading-tight">{show.perf.title}</h2>
              <p className="text-fg-2">
                {[show.perf.location, when.time].filter(Boolean).join(" · ")}
              </p>
            </div>
            <Link
              href="/performances"
              className="inline-flex h-10 items-center gap-1.5 font-medium text-link underline-offset-4 hover:underline sm:col-span-2 md:col-span-1"
            >
              All performances
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </section>
      )}

      {/* Featured */}
      <section className="mx-auto w-full max-w-6xl px-6 py-20 md:px-8 md:py-28">
        <div className="grid items-start gap-10 md:grid-cols-[5fr_7fr] md:gap-16">
          <h2 className="text-[34px] leading-[1.05] md:text-5xl">
            {homeContent.featuredTitle}
          </h2>
          <div>
            <div className="max-w-xl text-[17px] leading-7 text-fg-2 [&_p:last-child]:mb-0">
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
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/contact">Book the Accidentals</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/auditions">Audition for the group</Link>
              </Button>
            </div>
          </div>

          {photoUrl && (
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-hairline bg-surface md:col-span-2">
              <Image
                src={photoUrl}
                alt="The Accidentals in concert"
                fill
                sizes="(min-width: 1152px) 1088px, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
