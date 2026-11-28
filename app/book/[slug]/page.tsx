import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BookingFlow } from "@/components/Booking";
import { HOSTELS, getHostel } from "@/lib/data";

export const metadata: Metadata = { title: "Book your seat" };

export function generateStaticParams() {
  return HOSTELS.map((h) => ({ slug: h.slug }));
}

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const h = getHostel(slug);
  if (!h) notFound();
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <BookingFlow hostel={h} />
    </Suspense>
  );
}
