import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AOSInitializer from "@/components/AOSInitializer";
import PageTransition from "@/components/PageTransition";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-fraunces",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GNAT Aviation | Aero Engine Consultancy & Lifecycle Management in India",
    template: "%s | GNAT Aviation",
  },
  description:
    "GNAT Aviation is a Hyderabad-based aero engine consultancy & MRO services company supporting airlines, lessors, and operators with 24/7 AOG support, lease redelivery, PMA/DER repair strategy, and engine asset management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${sourceSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#3F4A5A] overflow-x-clip">
        <AOSInitializer />
        <Header />
        <main className="flex-1 overflow-x-clip">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
