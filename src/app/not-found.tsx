import type { Metadata } from "next";
import Link from "next/link";
import { Tars } from "@/components/mascot/Tars";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="wrap grid min-h-svh place-items-center py-16 text-center">
      <div className="flex max-w-md flex-col items-center">
        <Tars pose="confused" label="TARS looking confused" className="h-auto w-40" />
        <h1 className="h-section mt-6">Hmm. That page isn&apos;t here.</h1>
        <p className="lede mt-4">TARS checked everywhere. It might have moved, or never existed.</p>
        <Link className="btn btn-primary mt-8" href="/">
          Back to the home page
        </Link>
      </div>
    </main>
  );
}
