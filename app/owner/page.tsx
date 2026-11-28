import type { Metadata } from "next";
import { OwnerDashboard } from "@/components/OwnerDashboard";

export const metadata: Metadata = { title: "Owner dashboard" };

export default function OwnerPage() {
  return <OwnerDashboard />;
}
