import type { Metadata } from "next";
import { WhyPage } from "@/components/Info";

export const metadata: Metadata = { title: "Why Hostilify" };

export default function Page() {
  return <WhyPage />;
}
