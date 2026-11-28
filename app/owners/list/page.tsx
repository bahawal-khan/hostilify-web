import type { Metadata } from "next";
import { ListHostelForm } from "@/components/Owners";

export const metadata: Metadata = { title: "List your hostel" };

export default function ListPage() {
  return <ListHostelForm />;
}
