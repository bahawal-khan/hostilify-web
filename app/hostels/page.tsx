import type { Metadata } from "next";
import { Suspense } from "react";
import { Browse } from "@/components/Browse";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Browse verified hostels" };

export default function HostelsPage() {
  return (
    <>
      <PageHero eyebrow="Browse" title={<>Verified hostels in <span className="gradient-text">Lahore, Islamabad & Karachi</span></>} sub="Every price below already includes your Hostilify student discount." />
      <div className="pt-8">
        <Suspense fallback={<Container><div className="h-96 animate-pulse rounded-3xl bg-surface-2" /></Container>}>
          <Browse />
        </Suspense>
      </div>
    </>
  );
}
