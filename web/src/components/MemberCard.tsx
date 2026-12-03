"use client";

import Image from "next/image";
import { Member, urlFor } from "@/lib/sanity";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface MemberCardProps {
  member: Member;
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((p) => /^[A-Za-z]/.test(p) && !p.endsWith("."))
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

export default function MemberCard({ member }: MemberCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  const facts = [
    { label: "Voice part", value: member.voicePart },
    { label: "Class", value: member.gradYear ? `${member.gradYear}` : null },
    { label: "Major", value: member.major },
    { label: "Hometown", value: member.hometown },
  ].filter((f) => f.value);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="group w-full rounded-2xl text-left"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-hairline bg-ink-850">
          {member.image ? (
            <Image
              src={urlFor(member.image).width(600).height(750).url()}
              alt={member.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition-opacity duration-150 group-hover:opacity-90"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-serif text-4xl text-paper-3">
              {initials(member.name)}
            </div>
          )}
        </div>
        <div className="px-1 pt-3">
          <h3 className="text-lg leading-6 text-paper transition-colors duration-150 group-hover:text-gold-ink">
            {member.name}
          </h3>
          <p className="mt-0.5 font-mono text-xs text-paper-3">
            {member.voicePart}
            {member.gradYear ? ` · ’${String(member.gradYear).slice(-2)}` : ""}
          </p>
        </div>
      </button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-xl rounded-2xl border-hairline bg-ink-850 p-6 text-paper md:p-8">
          <DialogHeader className="text-left">
            <DialogTitle className="font-serif text-3xl font-normal leading-tight">
              {member.name}
            </DialogTitle>
            <DialogDescription className="sr-only">
              About {member.name}
            </DialogDescription>
          </DialogHeader>

          <dl className="mt-2 grid grid-cols-2 gap-x-6 gap-y-4 text-[15px]">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-paper-3">{f.label}</dt>
                <dd className="text-paper">{f.value}</dd>
              </div>
            ))}
          </dl>

          {member.bio && (
            <p className="mt-2 border-t border-hairline pt-5 leading-7 text-paper-2">
              {member.bio}
            </p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
