"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItemProps {
  question: string;
  answer: string;
}

export default function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="border-b border-hairline last:border-0">
      <button
        type="button"
        className="group flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span className="text-[17px] text-paper transition-colors duration-150 group-hover:text-gold-ink">
          {question}
        </span>
        <ChevronDown
          className={cn(
            "h-[18px] w-[18px] shrink-0 text-paper-3 transition-transform duration-200 ease-out",
            isOpen && "rotate-180"
          )}
          strokeWidth={1.5}
        />
      </button>
      {isOpen && (
        <div
          id={panelId}
          className="-mt-1 max-w-2xl pb-5 leading-7 text-paper-2 animate-in fade-in slide-in-from-top-1 duration-200"
        >
          {answer}
        </div>
      )}
    </div>
  );
}
