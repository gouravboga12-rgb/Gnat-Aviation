import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";
import { SERVICES } from "@/data/aviationData";

const service = SERVICES.find((s) => s.id === "asset-management")!;

export const metadata: Metadata = {
  title: service.title,
  description: service.summary,
};

export default function AssetManagementPage() {
  return (
    <ServiceDetailTemplate
      service={service}
      visualType="turbine"
      nextServiceHref="/services/lease-return/"
      nextServiceLabel="Lease Return & Engine Trading"
    />
  );
}
