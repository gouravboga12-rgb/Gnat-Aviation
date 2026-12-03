import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";
import { SERVICES } from "@/data/aviationData";

const service = SERVICES.find((s) => s.id === "lifecycle-repair")!;

export const metadata: Metadata = {
  title: service.title,
  description: service.summary,
};

export default function LifecycleRepairPage() {
  return (
    <ServiceDetailTemplate
      service={service}
      visualType="turbine"
      nextServiceHref="/services/mro-charter/"
      nextServiceLabel="MRO Partner Coordination & Executive Charter"
    />
  );
}
