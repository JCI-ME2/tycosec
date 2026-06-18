import { VideoProductSelector } from "@/components/video-product-selector";
import { Hero } from "@/components/hero";

export default function ExacqHwPage() {
  return (
    <>
      <Hero title="Exacq Hardware" subtitle="Select your Hardware PN based on OS, Channels, features or Storage" />
      <VideoProductSelector
        sheet="Exacq HW"
        category="Exacq Hardware"
        filterColumns={["Hardware Type", "Max Channels / Servers / Streams", "Operating System", "Software Pro / Ent", "Usable Storage", "Form Factor /  Features"]}
      />
    </>
  );
}
