import type { Metadata } from "next";
import { RedirectHome } from "@/components/ui/RedirectHome";

export const metadata: Metadata = {
  title: "Moved",
  robots: { index: false, follow: true },
  alternates: { canonical: "/" },
};

export default function Page() {
  return <RedirectHome />;
}
