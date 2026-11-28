import type { Metadata } from "next";
import { StudentDashboard } from "@/components/StudentDashboard";

export const metadata: Metadata = { title: "My dashboard" };

export default function DashboardPage() {
  return <StudentDashboard />;
}
