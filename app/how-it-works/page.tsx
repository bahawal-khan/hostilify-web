import type { Metadata } from "next";
import { HowPage } from "@/components/Info";

export const metadata: Metadata = { title: "How it works" };

export default function Page() {
  return <HowPage />;
}
