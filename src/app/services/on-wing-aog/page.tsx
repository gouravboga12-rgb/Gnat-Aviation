import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";
import { SERVICES } from "@/data/aviationData";

const service = SERVICES.find((s) => s.id === "on-wing-aog")!;

export const metadata: Metadata = {
  title: service.title,
  description: service.summary,
};

export default function OnWingAogPage() {
  return (
    <ServiceDetailTemplate
      service={service}
      visualType="turbofan"
      engineZone="fan"
      videoSrc="/videos/gnat-engine-operations.mp4"
      nextServiceHref="/services/asset-management/"
      nextServiceLabel="Asset Management & Engine Health Monitoring"
    />
  );
}
