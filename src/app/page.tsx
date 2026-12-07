import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { StatsStrip } from "@/components/home/StatsStrip";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Experience } from "@/components/home/Experience";
import { Stack } from "@/components/home/Stack";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-paper-bg font-sans text-paper-text">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-paper-ink focus:px-4 focus:py-3 focus:text-paper-surface"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <StatsStrip />
        <SelectedWork />
        <Experience />
        <Stack />
        <Contact />
      </main>
    </div>
  );
}
