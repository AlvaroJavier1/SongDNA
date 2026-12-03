import { Link } from "react-router";
import type { Connection, ConnectionType, Song } from "../types";
import { ArtistLinks } from "./ArtistLinks";

const typeColor: Record<ConnectionType, string> = {
  SAMPLE: "text-sample border-sample",
  INTERPOLATION: "text-interpolation border-interpolation",
  COVER: "text-cover border-cover",
  REMIX: "text-remix border-remix",
};

interface Props {
  song: Song;
  connection: Connection;
}

export function ConnectionRow({ song, connection }: Props) {
  const { type, description, story, sourceUrl } = connection;
  // Solo se enlazan URLs http(s), por seguridad
  const safeUrl =
    sourceUrl && /^https?:\/\//i.test(sourceUrl) ? sourceUrl : null;

  return (
    <li className="border-b-2 border-ink py-5 last:border-b-0">
      <div className="flex flex-wrap items-start gap-x-4 gap-y-3">
        <div
          className="flex size-16 flex-none items-center justify-center bg-hot"
          aria-hidden="true"
        >
          <div className="size-9 rounded-full bg-ink" />
        </div>

        <div className="min-w-0 flex-1 basis-32">
          <Link
            to={`/canciones/${song.id}`}
            className="wrap-break-word text-2xl font-black uppercase leading-none hover:text-ember"
          >
            {song.title}
          </Link>
          <p className="mt-1 text-sm">
            <ArtistLinks artists={song.artists} />
            {song.year ? `, ${song.year}` : ""}
          </p>
        </div>

        <span
          className={`border-2 px-2 py-0.5 font-mono text-xs tracking-wider ${typeColor[type]}`}
        >
          {type}
        </span>
      </div>

      {description && (
        <p className="mt-3 font-mono text-sm leading-relaxed">{description}</p>
      )}

      {story && (
        <div className="mt-4 border-l-4 border-hot pl-4">
          <p className="font-mono text-xs tracking-widest text-ink-soft">
            HISTORIA
          </p>
          <p className="mt-1 max-w-prose leading-relaxed">{story}</p>
        </div>
      )}

      {safeUrl && (
        <a
          href={safeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block font-mono text-xs tracking-wider underline"
        >
          VER FUENTE
          <span className="sr-only">
            {" "}
            de {song.title} (se abre en otra pestaña)
          </span>
        </a>
      )}
    </li>
  );
}
