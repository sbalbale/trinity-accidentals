import { getFooter, FooterData } from "@/lib/sanity";
import Link from "next/link";
import { Crest } from "@/components/crest";
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaTiktok,
  FaTwitter,
  FaLinkedin,
  FaSpotify,
  FaApple,
  FaMusic,
} from "react-icons/fa6";

const platformIcons = {
  facebook: FaFacebook,
  instagram: FaInstagram,
  youtube: FaYoutube,
  tiktok: FaTiktok,
  twitter: FaTwitter,
  linkedin: FaLinkedin,
  spotify: FaSpotify,
  apple: FaApple,
} as const;

const platformLabels: Record<string, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  youtube: "YouTube",
  tiktok: "TikTok",
  twitter: "X",
  linkedin: "LinkedIn",
  spotify: "Spotify",
  apple: "Apple Music",
};

export async function Footer() {
  let footerData: FooterData | null = null;
  try {
    footerData = await getFooter();
  } catch (e) {
    console.error("Error fetching footer:", e);
  }

  const currentYear = new Date().getFullYear();
  const copyrightText =
    footerData?.copyrightText?.replace(/\s*All rights reserved\.?/i, "").replace(/\.$/, "") ||
    `© ${currentYear} Trinity College Accidentals`;
  const tagline = footerData?.tagline || "Singing at Trinity since 1993";

  return (
    <footer className="relative mt-auto bg-oxblood text-cream-3">
      {/* iOS Safari overscroll color */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          display: "block",
          width: "100vw",
          height: "48px",
          zIndex: -1,
          pointerEvents: "none",
        }}
        aria-hidden="true"
      >
        <div className="h-[100vh] w-full bg-oxblood" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <Crest
            variant="wordmark"
            className="h-[18px] w-[186px] text-cream"
            title="Accidentals"
          />
          <p className="mt-3 text-sm text-cream-2">{tagline}</p>
          <p className="mt-1 font-mono text-xs">{copyrightText}</p>
        </div>

        {footerData?.socialLinks && footerData.socialLinks.length > 0 && (
          <ul className="flex flex-wrap gap-1">
            {footerData.socialLinks.map((link) => {
              const Icon =
                platformIcons[link.platform as keyof typeof platformIcons] ||
                FaMusic;
              const label = platformLabels[link.platform] || link.platform;
              return (
                <li key={link.platform}>
                  <Link
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 items-center gap-2 rounded-md px-3 text-sm text-cream-2 transition-colors duration-150 hover:bg-cream/10 hover:text-cream"
                  >
                    <Icon className="h-4 w-4 text-cream-3" aria-hidden />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </footer>
  );
}
