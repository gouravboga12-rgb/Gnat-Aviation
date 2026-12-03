import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";
import { SERVICES } from "@/data/aviationData";

const service = SERVICES.find((s) => s.id === "lease-return")!;

export const metadata: Metadata = {
  title: service.title,
  description: service.summary,
};

export default function LeaseReturnPage() {
  return (
    <ServiceDetailTemplate
      service={service}
      visualType="turbofan"
      engineZone="all"
      defaultCutaway
      includeLeasePillars
      nextServiceHref="/services/lifecycle-repair/"
      nextServiceLabel="Material, Repair Strategy & Lifecycle Management"
    />
  );
}
