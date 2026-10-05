import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { VideoGrid } from "@/components/videos/VideoGrid";

export const metadata: Metadata = pageMetadata({
  title: "Videos",
  description: "Videos de ANAKIN: Re Firme e Incidente en el Oeste.",
  path: "/videos",
});

export default function VideosPage() {
  return (
    <Section>
      <PageHeader path="VIDEOS" title="VIDEOS" />
      <VideoGrid />
    </Section>
  );
}
