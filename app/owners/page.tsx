import type { Metadata } from "next";
import { OwnersLanding } from "@/components/Owners";

export const metadata: Metadata = { title: "For hostel owners" };

export default function OwnersPage() {
  return <OwnersLanding />;
}
