"use client";

import dynamic from "next/dynamic";
import type { EngineZoneId } from "@/components/TurbofanEngine3D";

function Model3DFallback({ heightClass = "h-[420px]" }: { heightClass?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-2xl border border-white/15 bg-[#07172D] overflow-hidden ${heightClass} flex flex-col justify-between p-4 skeleton-shimmer-dark`}
    >
      <div className="h-4 w-48 rounded bg-white/10" />
      <div className="mx-auto w-24 h-24 rounded-full border-4 border-dashed border-[#A9C4E8]/30 animate-spin" />
      <div className="h-10 w-full rounded bg-white/10" />
    </div>
  );
}

export const DynamicTurbofanEngine3D = dynamic<{
  compact?: boolean;
  defaultCutaway?: boolean;
  initialZone?: EngineZoneId;
  headerTitle?: string;
}>(() => import("@/components/TurbofanEngine3D"), {
  ssr: false,
  loading: () => <Model3DFallback heightClass="h-[380px] sm:h-[520px]" />,
});

export const DynamicTurbineAirfoil3D = dynamic(
  () => import("@/components/TurbineAirfoil3D"),
  {
    ssr: false,
    loading: () => <Model3DFallback heightClass="h-[340px] sm:h-[420px]" />,
  }
);

export const DynamicGlobalNetwork3D = dynamic(
  () => import("@/components/GlobalNetwork3D"),
  {
    ssr: false,
    loading: () => <Model3DFallback heightClass="h-[360px] sm:h-[460px]" />,
  }
);
