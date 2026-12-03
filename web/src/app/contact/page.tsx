import ContactForm from "@/components/contact-form";
import { PageHeader } from "@/components/accidental";

export default function ContactPage() {
  return (
    <main className="flex-grow">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 pb-24 md:grid-cols-[5fr_7fr] md:gap-16 md:px-8">
        <div className="[&>header]:px-0">
          <PageHeader
            title="Book the Accidentals"
            lead="Weddings, alumni events, parties and concerts. Tell us about the event and we'll get back to you by email."
          />
        </div>
        <div className="rise-in-2 md:pt-24">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
