"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function InsightsRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/projects/");
  }, [router]);

  return (
    <div className="min-h-[55vh] flex flex-col items-center justify-center px-6 text-center bg-white">
      <meta httpEquiv="refresh" content="0;url=/projects/" />
      <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545] mb-3">
        Project Experience &amp; Technical Briefs
      </h1>
      <p className="text-[#4F5B6D] max-w-md mb-6">
        Redirecting you to our Projects page with 11 documented aviation projects and technical briefs.
      </p>
      <Link
        href="/projects/"
        className="bg-[#0B2545] text-white px-6 py-3 rounded font-semibold text-sm"
      >
        Continue to Projects
      </Link>
    </div>
  );
}
