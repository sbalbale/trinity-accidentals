"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NavbarData, urlFor } from "@/lib/sanity";
import { Sharp } from "@/components/accidental";
import { cn } from "@/lib/utils";

interface NavigationProps {
  data: NavbarData | null;
}

export function Navigation({ data }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const links = data?.links || [
    { title: "About", url: "/about" },
    { title: "Members", url: "/members" },
    { title: "Performances", url: "/performances" },
    { title: "Repertoire", url: "/repertoire" },
    { title: "Auditions", url: "/auditions" },
    { title: "Contact", url: "/contact" },
  ];

  const groupName = data?.groupName || "The Accidentals";
  const logoUrl = data?.logoDark
    ? urlFor(data.logoDark).url()
    : data?.logo
      ? urlFor(data.logo).url()
      : null;

  const isActive = (url: string) =>
    url === "/" ? pathname === "/" : pathname?.startsWith(url);

  return (
    <nav className="sticky top-0 z-50 border-b border-hairline bg-ink-950/90 backdrop-blur-md supports-[backdrop-filter]:bg-ink-950/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md text-paper transition-colors duration-150 hover:text-white"
          onClick={() => setIsOpen(false)}
        >
          {logoUrl ? (
            <span className="relative h-7 w-7">
              <Image src={logoUrl} alt="" fill className="object-contain" />
            </span>
          ) : (
            <Sharp className="h-5 w-4" />
          )}
          <span className="font-serif text-[19px] leading-none">
            {groupName}
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.url}
              href={link.url}
              aria-current={isActive(link.url) ? "page" : undefined}
              className={cn(
                "flex h-8 items-center rounded-md px-3 text-sm transition-colors duration-150",
                isActive(link.url)
                  ? "bg-ink-800 text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                  : "text-paper-2 hover:text-paper"
              )}
            >
              {link.title}
            </Link>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="flex h-9 w-9 items-center justify-center rounded-md text-paper-2 transition-colors duration-150 hover:bg-ink-800 hover:text-paper md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X className="h-[18px] w-[18px]" strokeWidth={1.5} />
          ) : (
            <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="absolute left-0 top-full flex w-full flex-col gap-1 border-b border-hairline bg-ink-950 px-4 py-3 animate-in fade-in slide-in-from-top-1 duration-200 md:hidden">
          {links.map((link) => (
            <Link
              key={link.url}
              href={link.url}
              aria-current={isActive(link.url) ? "page" : undefined}
              className={cn(
                "flex h-11 items-center rounded-md px-3 text-[15px] transition-colors duration-150",
                isActive(link.url)
                  ? "bg-ink-800 text-paper"
                  : "text-paper-2 hover:text-paper"
              )}
              onClick={() => setIsOpen(false)}
            >
              {link.title}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
