import { Suspense } from "react";
import { SiteShell } from "@/components/site-shell";
import { getListings } from "@/lib/listings";
import { getSocieties } from "@/lib/societies";

async function Listings() {
  const [listings, societies] = await Promise.all([getListings(), getSocieties()]);
  return <SiteShell listings={listings} societies={societies} />;
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Listings />
    </Suspense>
  );
}
