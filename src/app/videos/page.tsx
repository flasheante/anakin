import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { videos } from "@/data/videos";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { RetroWindow } from "@/components/retro/RetroWindow";
import { YouTubeEmbed } from "@/components/videos/YouTubeEmbed";

export const metadata: Metadata = pageMetadata({
  title: "Videos",
  description: "Videos de ANAKIN: Re Firme e Incidente en el Oeste.",
  path: "/videos",
});

export default function VideosPage() {
  return (
    <Section>
      <PageHeader path="VIDEOS" title="VIDEOS" />
      <ul className="grid gap-10 lg:grid-cols-2">
        {videos.map((v) => (
          <li key={v.id}>
            <RetroWindow title={`${v.title.toUpperCase()}.MPG`} bodyClassName="p-2 sm:p-3">
              <YouTubeEmbed youtubeId={v.youtubeId} title={`ANAKIN — ${v.title}`} />
            </RetroWindow>
          </li>
        ))}
      </ul>
    </Section>
  );
}
