"use client";

import { useState } from "react";
import { sendBookingEmail } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

function Field({
  id,
  label,
  optional,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="font-normal text-paper-2">
        {label}
        {optional && <span className="text-paper-3">Optional</span>}
      </Label>
      {children}
    </div>
  );
}

/** Booking request form, shared by Performances and Contact */
export default function BookingForm() {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setStatus("submitting");
    setErrorMessage(null);

    const result = await sendBookingEmail(formData);

    if (result.error) {
      setStatus("error");
      setErrorMessage(result.error);
    } else {
      setStatus("success");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-hairline bg-ink-850 p-6 md:p-8">
        <h3 className="text-2xl">Request sent</h3>
        <p className="mt-2 leading-7 text-paper-2">
          Thanks for thinking of us. We&apos;ll reply by email to talk through
          the details.
        </p>
        <Button
          variant="outline"
          onClick={() => setStatus("idle")}
          className="mt-6"
        >
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form
      action={handleSubmit}
      className="rounded-2xl border border-hairline bg-ink-850 p-6 md:p-8"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="name" label="Name or organization">
          <Input type="text" id="name" name="name" required autoComplete="name" />
        </Field>

        <Field id="email" label="Email">
          <Input
            type="email"
            id="email"
            name="email"
            required
            autoComplete="email"
          />
        </Field>

        <Field id="eventType" label="Event">
          <Input
            type="text"
            id="eventType"
            name="eventType"
            required
            placeholder="Wedding, reunion, concert"
          />
        </Field>

        <Field id="date" label="Date">
          <Input type="date" id="date" name="date" required className="[color-scheme:dark]" />
        </Field>

        <div className="md:col-span-2">
          <Field id="details" label="Details" optional>
            <Textarea
              id="details"
              name="details"
              rows={4}
              placeholder="Venue, timing, how many songs"
              className="min-h-28"
            />
          </Field>
        </div>
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-negative/30 bg-negative/10 px-4 py-3 text-sm text-paper"
        >
          {errorMessage || "Something went wrong. Please try again."}
        </p>
      )}

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm text-paper-3">We reply by email</p>
        <Button type="submit" size="lg" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Send request"}
        </Button>
      </div>
    </form>
  );
}
