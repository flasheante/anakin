import { videos } from "@/data/videos";
import { RetroWindow } from "@/components/retro/RetroWindow";
import { YouTubeEmbed } from "@/components/videos/YouTubeEmbed";

/** Every video in src/data/videos.ts, each in its own window. Shared by the home and /videos. */
export function VideoGrid() {
  return (
    <ul className="grid gap-10 lg:grid-cols-2">
      {videos.map((v) => (
        <li key={v.id}>
          <RetroWindow title={`${v.title.toUpperCase()}.MPG`} bodyClassName="p-2 sm:p-3">
            <YouTubeEmbed youtubeId={v.youtubeId} title={`ANAKIN — ${v.title}`} />
          </RetroWindow>
        </li>
      ))}
    </ul>
  );
}
