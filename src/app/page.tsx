import { Suspense } from "react";
import { SiteShell } from "@/components/site-shell";
import { getListings } from "@/lib/listings";

async function Listings() {
  return <SiteShell listings={await getListings()} />;
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Listings />
    </Suspense>
  );
}
