import { getSongs, Song } from "@/lib/sanity";
import SongRow from "@/components/SongCard";
import { PageHeader, Sharp } from "@/components/accidental";

export const revalidate = 60;

const SEASON_ORDER: Record<string, number> = { spring: 0, summer: 1, fall: 2 };

/** "Fall 2025" → sortable number; anything else (e.g. "Classic") sorts last */
function semesterRank(label: string) {
  const match = label.match(/(spring|summer|fall)\s+(\d{4})/i);
  if (!match) return -Infinity;
  return Number(match[2]) * 10 + SEASON_ORDER[match[1].toLowerCase()];
}

function groupSongs(songs: Song[]) {
  const groups = new Map<string, Song[]>();
  for (const song of songs) {
    const raw = song.semesterLearned?.trim() || "Classic";
    const key = /classic/i.test(raw) ? "Classics" : raw;
    groups.set(key, [...(groups.get(key) || []), song]);
  }
  const sorted = [...groups.entries()].sort(
    ([a], [b]) => semesterRank(b) - semesterRank(a)
  );
  // Number the whole program continuously, like a printed setlist
  let n = 0;
  return sorted.map(([label, list]) => ({
    label,
    songs: list.map((song) => ({ song, index: ++n })),
  }));
}

export default async function RepertoirePage() {
  let songs: Song[] = [];
  let failed = false;

  try {
    songs = await getSongs();
  } catch (e) {
    failed = true;
    console.error("Error fetching songs:", e);
  }

  const groups = groupSongs(songs);

  return (
    <main className="flex-grow">
      <PageHeader
        title="Repertoire"
        lead="What we sing right now: arrangements written by current members, and the alumni classics every new class learns."
        meta={songs.length > 0 ? `${songs.length} songs` : undefined}
      />

      <section className="mx-auto w-full max-w-6xl px-6 pb-24 md:px-8">
        {(failed || songs.length === 0) && (
          <p className="rounded-xl border border-hairline bg-ink-850 px-6 py-5 text-paper-2">
            The song list is being updated. Check back soon.
          </p>
        )}

        <div className="space-y-14">
          {groups.map(({ label, songs: list }) => (
            <section key={label} aria-labelledby={`set-${label}`}>
              <div className="flex items-baseline justify-between border-b border-hairline-strong pb-3">
                <h2
                  id={`set-${label}`}
                  className="flex items-center gap-3 text-2xl"
                >
                  <Sharp className="h-[14px] w-[10px] -translate-y-px" />
                  {label}
                </h2>
                <span className="font-mono text-xs tabular-nums text-paper-3">
                  {list.length} {list.length === 1 ? "song" : "songs"}
                </span>
              </div>
              <ol>
                {list.map(({ song, index }) => (
                  <SongRow key={song._id} song={song} index={index} />
                ))}
              </ol>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
