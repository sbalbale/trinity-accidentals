import ContactForm from "@/components/contact-form";

export default function ContactPage() {
  return (
    <main className="flex-grow">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 pb-24 pt-16 md:grid-cols-[5fr_7fr] md:gap-16 md:px-8 md:pt-24">
        <header className="rise-in">
          <h1 className="text-[40px] leading-[1.04] tracking-[-0.01em] md:text-[52px]">
            Book the Accidentals
          </h1>
          <p className="mt-4 max-w-md text-[17px] leading-7 text-fg-2">
            Weddings, alumni events, parties and concerts. Tell us about the
            event and we&apos;ll get back to you by email.
          </p>
        </header>
        <div className="rise-in-2">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
