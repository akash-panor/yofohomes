import { Suspense } from "react";
import { SiteShell } from "@/components/site-shell";
import { getSocieties } from "@/lib/societies";

async function Societies() {
  return <SiteShell societies={await getSocieties()} />;
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Societies />
    </Suspense>
  );
}
