import type { Metadata } from "next";
import { BusinessModelPage } from "@/components/BusinessModel";

export const metadata: Metadata = { title: "Business model" };

export default function Page() {
  return <BusinessModelPage />;
}
