"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Static-export stand-in for a server redirect: meta refresh plus a JS replace. */
export function RedirectHome() {
  useEffect(() => {
    window.location.replace("/");
  }, []);
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/" />
      <main className="wrap section">
        <p>
          This page has moved. <Link className="link" href="/">Go to the home page</Link>.
        </p>
      </main>
    </>
  );
}
