import { Song } from "@/lib/sanity";
import { ArrowUpRight } from "lucide-react";

interface SongRowProps {
  song: Song;
  index: number;
}

/** One line of the program: number, title, original artist, credits */
export default function SongRow({ song, index }: SongRowProps) {
  const arrangers = song.arrangers?.map((a) => a.name).join(", ");
  const soloists = song.soloists?.map((s) => s.name).join(", ");

  const content = (
    <div className="grid grid-cols-[32px_1fr] gap-x-4 gap-y-2 py-5 md:grid-cols-[40px_minmax(0,1fr)_minmax(0,320px)_72px] md:items-baseline md:gap-x-6">
      <span className="font-mono text-xs tabular-nums text-paper-3">
        {String(index).padStart(2, "0")}
      </span>

      <div className="min-w-0">
        <h3 className="text-xl leading-7 text-paper transition-colors duration-150 group-hover:text-gold-ink">
          {song.title}
        </h3>
        {song.originalArtist && (
          <p className="text-sm text-paper-3">{song.originalArtist}</p>
        )}
      </div>

      <dl className="col-start-2 space-y-0.5 text-sm md:col-start-auto">
        {arrangers && (
          <div className="flex gap-2">
            <dt className="w-12 shrink-0 text-paper-3">Arr.</dt>
            <dd className="text-paper-2">{arrangers}</dd>
          </div>
        )}
        {soloists && (
          <div className="flex gap-2">
            <dt className="w-12 shrink-0 text-paper-3">Solo</dt>
            <dd className="text-paper-2">{soloists}</dd>
          </div>
        )}
      </dl>

      <span className="col-start-2 md:col-start-auto md:text-right">
        {song.recordingUrl && (
          <span className="inline-flex items-center gap-1 text-sm text-paper-2 transition-colors duration-150 group-hover:text-gold-ink">
            Listen
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </span>
        )}
      </span>
    </div>
  );

  if (song.recordingUrl) {
    return (
      <li className="border-b border-hairline last:border-0">
        <a
          href={song.recordingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group -mx-3 block rounded-lg px-3 transition-colors duration-150 hover:bg-ink-850"
        >
          {content}
        </a>
      </li>
    );
  }

  return <li className="border-b border-hairline last:border-0">{content}</li>;
}
