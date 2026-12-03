import * as LucideIcons from "lucide-react";

import { getAboutPage } from "@/lib/sanity";
import { PortableText } from "@portabletext/react";
import { portableTextComponents } from "@/components/portable-text";
import { PageHeader } from "@/components/accidental";

export const revalidate = 60;

export default async function AboutPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let aboutContent: any = {
    title: "Our Legacy",
    description: null,
    values: [
      {
        title: "Brotherhood",
        description:
          "We're not just singers. We're brothers who support each other on stage and off it.",
        icon: "Users",
      },
      {
        title: "Musicianship",
        description:
          "Members write most of our arrangements, and we rehearse them until the blend is right.",
        icon: "Music",
      },
      {
        title: "Tradition",
        description:
          "Every new class learns the songs the alumni left behind, and adds a few of its own.",
        icon: "Award",
      },
    ],
  };

  try {
    const fetchedAbout = await getAboutPage();
    if (fetchedAbout) {
      aboutContent = {
        title: fetchedAbout.title,
        description: fetchedAbout.description,
        values: fetchedAbout.values || aboutContent.values,
      };
    }
  } catch (e) {
    console.error("Error fetching about page:", e);
  }

  return (
    <main className="flex-grow">
      <PageHeader title={aboutContent.title} meta="Est. 1993" />

      <section className="mx-auto w-full max-w-6xl px-6 pb-24 md:px-8">
        <div className="grid gap-12 md:grid-cols-[7fr_5fr] md:gap-16">
          <div className="max-w-2xl text-lg leading-8 text-paper-2 [&_p:last-child]:mb-0">
            {aboutContent.description ? (
              <PortableText
                value={aboutContent.description}
                components={portableTextComponents}
              />
            ) : (
              <p>
                Since our founding in 1993, the Trinity College Accidentals have
                been more than a vocal group. We&apos;re a brotherhood held
                together by the music, and each class hands the songs, the
                arrangements and the friendships to the next.
              </p>
            )}
          </div>

          <ul className="border-t border-hairline-strong">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {aboutContent.values.map((value: any, i: number) => {
              const iconName = value.icon || "Users";
              const IconComponent =
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (LucideIcons as any)[iconName] || (LucideIcons as any).Users;

              return (
                <li
                  key={i}
                  className="grid grid-cols-[18px_1fr] gap-x-4 border-b border-hairline py-6"
                >
                  <IconComponent
                    className="mt-1.5 h-[18px] w-[18px] text-paper-3"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <div>
                    <h2 className="text-xl leading-7">{value.title}</h2>
                    <p className="mt-1 leading-7 text-paper-2">
                      {value.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </main>
  );
}
