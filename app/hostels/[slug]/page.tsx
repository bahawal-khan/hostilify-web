import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HostelDetail } from "@/components/HostelDetail";
import { HOSTELS, getHostel } from "@/lib/data";

export function generateStaticParams() {
  return HOSTELS.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const h = getHostel(slug);
  return { title: h ? `${h.name}, ${h.city}` : "Hostel not found" };
}

export default async function HostelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const h = getHostel(slug);
  if (!h) notFound();
  return <HostelDetail hostel={h} />;
}
