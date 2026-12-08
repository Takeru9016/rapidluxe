"use client";

import Link from "next/link";
import { DealCard } from "@/components/cards/DealCard";
import { PackageCard } from "@/components/cards/PackageCard";
import {
  AMAZING_THAILAND_TRADEMARK_NOTICE,
  AmazingThailandLogo,
} from "@/components/shared/AmazingThailandLogo";
import { PackageCardSkeleton } from "@/components/shared/Skeletons";
import { Button } from "@/components/ui/button";
import { useDeals } from "@/hooks/api/useDeals";
import { usePackages } from "@/hooks/api/usePackages";
import {
  isThailandDestination,
  THAILAND_DESTINATION_SLUG,
} from "@/lib/thailand";
import { PILL_BUTTON_CLASS } from "@/lib/ui-tokens";
import { cn } from "@/lib/utils";

interface ThailandOffersProps {
  className?: string;
}

export function ThailandOffers({ className }: ThailandOffersProps) {
  const packagesQuery = usePackages({
    destination: THAILAND_DESTINATION_SLUG,
    sort: "featured",
    limit: 50,
  });
  const dealsQuery = useDeals();

  const packages = (packagesQuery.data?.data ?? []).filter((pkg) =>
    isThailandDestination(pkg.destination),
  );
  const dealByPackageId = new Map(
    (dealsQuery.data?.data ?? [])
      .filter((deal) => isThailandDestination(deal.package?.destination))
      .map((deal) => [deal.packageId, deal]),
  );
  const hasDeals = packages.some((pkg) => dealByPackageId.has(pkg.id));
  const isLoading = packagesQuery.isLoading || dealsQuery.isLoading;

  if (!isLoading && packages.length === 0) return null;

  return (
    <section
      id="thailand"
      aria-labelledby="thailand-offers-heading"
      className={cn("py-20 md:py-32", className)}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
          <AmazingThailandLogo size="lg" />
          <p className="mt-8 font-sans text-xs uppercase tracking-widest text-(--color-gold)">
            Thailand Journeys
          </p>
          <h2
            id="thailand-offers-heading"
            className="font-display font-light text-4xl md:text-5xl text-(--color-white) mt-3"
          >
            Amazing Thailand, Planned by RapidLuxe
          </h2>
          <p className="font-sans text-(--color-white-muted) mt-4">
            Island escapes, city culture and wellness stays, each planned end to
            end by our team when you book directly with us.{" "}
            {hasDeals
              ? "Limited-time savings are running on selected Thailand journeys, shown below with their validity dates."
              : "Ask us about current offers for your travel dates when you enquire."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton placeholders
                <PackageCardSkeleton key={i} />
              ))
            : packages.map((pkg) => {
                const deal = dealByPackageId.get(pkg.id);
                return deal ? (
                  <DealCard key={pkg.id} deal={deal} />
                ) : (
                  <PackageCard key={pkg.id} package={pkg} />
                );
              })}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button
            variant="outline-gold"
            className={cn(
              PILL_BUTTON_CLASS,
              "font-sans text-sm border-[#7D5413] text-[#7D5413] dark:border-(--color-accent-gold) dark:text-(--color-accent-gold)",
            )}
            asChild
          >
            <Link href={`/destinations/${THAILAND_DESTINATION_SLUG}`}>
              Discover Thailand
            </Link>
          </Button>
          <Button
            variant="gold"
            className={cn(PILL_BUTTON_CLASS, "font-sans text-sm")}
            asChild
          >
            <Link href="/contact">Enquire About Thailand Offers</Link>
          </Button>
        </div>

        <div className="mt-10 max-w-3xl mx-auto space-y-1 text-center font-sans text-xs text-(--color-text-secondary)">
          <p>
            Prices are per person, starting from, and exclude GST. Offers apply
            to selected travel dates, are subject to availability and are
            confirmed in your written quote.
          </p>
          <p>{AMAZING_THAILAND_TRADEMARK_NOTICE}</p>
        </div>
      </div>
    </section>
  );
}
