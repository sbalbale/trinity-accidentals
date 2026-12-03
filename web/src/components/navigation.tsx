"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NavbarData } from "@/lib/sanity";
import { Crest } from "@/components/crest";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

interface NavigationProps {
  data: NavbarData | null;
}

/** Sits on the maroon crest field, identical in light and dark */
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

  const isActive = (url: string) =>
    url === "/" ? pathname === "/" : pathname?.startsWith(url);

  return (
    <nav className="sticky top-0 z-50 bg-oxblood text-cream">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-6 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md"
          onClick={() => setIsOpen(false)}
        >
          <Crest variant="emblem" className="h-[22px] w-[30px]" />
          <span className="font-serif text-[21px] font-semibold leading-none">
            {groupName}
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <div className="hidden items-center gap-0.5 lg:flex">
            {links.map((link) => (
              <Link
                key={link.url}
                href={link.url}
                aria-current={isActive(link.url) ? "page" : undefined}
                className={cn(
                  "flex h-8 items-center rounded-md px-3 text-sm transition-colors duration-150",
                  isActive(link.url)
                    ? "bg-cream/12 text-cream"
                    : "text-cream-2 hover:text-cream"
                )}
              >
                {link.title}
              </Link>
            ))}
          </div>

          <ThemeToggle />

          <button
            className="flex h-9 w-9 items-center justify-center rounded-md text-cream-2 transition-colors duration-150 hover:bg-cream/10 hover:text-cream lg:hidden"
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
      </div>

      {isOpen && (
        <div className="absolute left-0 top-full flex w-full flex-col gap-0.5 border-t border-cream/12 bg-oxblood px-4 py-3 animate-in fade-in slide-in-from-top-1 duration-200 lg:hidden">
          {links.map((link) => (
            <Link
              key={link.url}
              href={link.url}
              aria-current={isActive(link.url) ? "page" : undefined}
              className={cn(
                "flex h-11 items-center rounded-md px-3 text-[15px] transition-colors duration-150",
                isActive(link.url)
                  ? "bg-cream/12 text-cream"
                  : "text-cream-2 hover:text-cream"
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
