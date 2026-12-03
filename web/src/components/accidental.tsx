import { cn } from "@/lib/utils";

/**
 * The site's signature: a small engraved sharp sign, the group's namesake.
 * Used as the wordmark glyph, the repertoire list marker and the "now" marker
 * on performances. Nowhere else.
 */
export function Sharp({
  className,
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 12 16"
      className={cn("inline-block h-4 w-3 shrink-0 text-gold", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="currentColor"
    >
      {/* stems */}
      <rect x="3.4" y="0.5" width="1.1" height="15" rx="0.4" />
      <rect x="7.5" y="0" width="1.1" height="15" rx="0.4" />
      {/* beams, thick and slanted like engraved notation */}
      <path d="M1 5.6 L11 3.4 L11 5.6 L1 7.8 Z" />
      <path d="M1 10.6 L11 8.4 L11 10.6 L1 12.8 Z" />
    </svg>
  );
}

/** Shared page header: serif title, optional lead and a mono meta line */
export function PageHeader({
  title,
  lead,
  meta,
  children,
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  meta?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="rise-in mx-auto w-full max-w-6xl px-6 pb-12 pt-16 md:px-8 md:pb-16 md:pt-24">
      {meta && (
        <p className="mb-4 font-mono text-xs text-paper-3">{meta}</p>
      )}
      <h1 className="max-w-3xl text-4xl leading-[1.1] tracking-[-0.02em] md:text-5xl">
        {title}
      </h1>
      {lead && (
        <div className="mt-4 max-w-xl text-lg leading-7 text-paper-2">
          {lead}
        </div>
      )}
      {children}
    </header>
  );
}
