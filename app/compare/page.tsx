import type { Metadata } from "next";
import { Suspense } from "react";
import { ComparePage } from "@/components/Info";

export const metadata: Metadata = { title: "Compare hostels" };

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ComparePage />
    </Suspense>
  );
}
