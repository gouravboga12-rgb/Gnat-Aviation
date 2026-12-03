import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";
import { SERVICES } from "@/data/aviationData";

const service = SERVICES.find((s) => s.id === "mro-charter")!;

export const metadata: Metadata = {
  title: service.title,
  description: service.summary,
};

export default function MroCharterPage() {
  return (
    <ServiceDetailTemplate
      service={service}
      visualType="globe"
      nextServiceHref="/engine-coverage/"
      nextServiceLabel="Engine Platforms & 3D Propulsion Explorer"
    />
  );
}
