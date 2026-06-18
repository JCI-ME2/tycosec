import { VideoProductSelector } from "@/components/video-product-selector";
import { Hero } from "@/components/hero";

export default function ExacqSwPage() {
  return (
    <>
      <Hero title="Exacq Software" subtitle="Select your Required license (Channel, SSA or Upgrade)" />
      <VideoProductSelector
        sheet="Exacq SW"
        category="Exacq Software"
        filterColumns={["License Type", "Level", "Validity"]}
      />
    </>
  );
}
