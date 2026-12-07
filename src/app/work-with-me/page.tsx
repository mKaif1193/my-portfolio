import type { Metadata } from "next";
import { DATA } from "@/data/Resume";
import { Header } from "@/components/founders/Header";
import { Hero } from "@/components/founders/Hero";
import { BuiltFor } from "@/components/founders/BuiltFor";
import { Services } from "@/components/founders/Services";
import { CaseStudy } from "@/components/founders/CaseStudy";
import { Process } from "@/components/founders/Process";
import { Pricing } from "@/components/founders/Pricing";
import { FinalCta } from "@/components/founders/FinalCta";

const { title, description } = DATA.founders.seo;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/work-with-me" },
  // Page metadata replaces the root openGraph and twitter objects, so the
  // shared fields are repeated here.
  openGraph: {
    title,
    description,
    url: "/work-with-me",
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function WorkWithMe() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[10px] focus:bg-night-amber focus:px-4 focus:py-3 focus:text-night-on-amber"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <BuiltFor />
        <Services />
        <CaseStudy />
        <Process />
        <Pricing />
        <FinalCta />
      </main>
    </>
  );
}
