import FAQItem from "@/components/FAQItem";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAuditionInfo, Audition } from "@/lib/sanity";
import { PortableText } from "@portabletext/react";
import { portableTextComponents } from "@/components/portable-text";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/accidental";

export const revalidate = 60;

export default async function AuditionsPage() {
  let auditionInfo: Audition | null = null;

  try {
    auditionInfo = await getAuditionInfo();
  } catch (e) {
    console.error("Error fetching audition info:", e);
  }

  // Fallback data if Sanity fetch fails or no document exists
  const fallbackFaqs = [
    {
      question: "Do I need to read music?",
      answer: "It helps, but it is not required. We test for ear and pitch.",
    },
    {
      question: "What should I prepare?",
      answer: "A verse and a chorus of a song that fits your voice.",
    },
    {
      question: "What is the time commitment?",
      answer: "We rehearse 3 times a week.",
    },
  ];

  const faqs = auditionInfo?.faqs || fallbackFaqs;
  const signupLink = auditionInfo?.signupLink;

  const SignUp = signupLink ? (
    <Button asChild size="lg">
      <Link href={signupLink} target="_blank" rel="noopener noreferrer">
        Sign up for auditions
        <ArrowUpRight strokeWidth={1.5} />
      </Link>
    </Button>
  ) : (
    <Button asChild size="lg" variant="outline">
      <Link href="/contact">Ask about auditions</Link>
    </Button>
  );

  return (
    <main className="flex-grow">
      <PageHeader
        title={auditionInfo?.title || "Join the Brotherhood"}
        lead={
          <div className="[&_p:last-child]:mb-0">
            {auditionInfo?.description ? (
              <PortableText
                value={auditionInfo.description}
                components={portableTextComponents}
              />
            ) : (
              <p>Auditions are held at the beginning of every semester.</p>
            )}
          </div>
        }
      >
        <div className="mt-8">{SignUp}</div>
      </PageHeader>

      <section className="mx-auto w-full max-w-6xl px-6 pb-24 md:px-8">
        <div className="grid gap-6 md:grid-cols-[5fr_7fr] md:gap-16">
          <h2 className="text-[30px] leading-tight md:pt-3">Questions we get every semester</h2>
          <div>
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-hairline bg-deep">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-16 md:flex-row md:items-center md:justify-between md:px-8">
          <h2 className="text-[34px] leading-tight">Ready to sing for us</h2>
          {SignUp}
        </div>
      </section>
    </main>
  );
}
