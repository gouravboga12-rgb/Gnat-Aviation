"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function WhyGnatRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/about/");
  }, [router]);

  return (
    <div className="min-h-[55vh] flex flex-col items-center justify-center px-6 text-center bg-white">
      <meta httpEquiv="refresh" content="0;url=/about/" />
      <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545] mb-3">
        Why GNAT is now part of About Us
      </h1>
      <p className="text-[#4F5B6D] max-w-md mb-6">
        Redirecting you to our unified About Us page featuring company background, Vision &amp; Mission, and Why GNAT advantages.
      </p>
      <Link
        href="/about/"
        className="bg-[#0B2545] text-white px-6 py-3 rounded font-semibold text-sm"
      >
        Continue to About Us
      </Link>
    </div>
  );
}
