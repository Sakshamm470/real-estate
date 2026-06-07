import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { listProperties } from "@/lib/properties.functions";
import { PropertyCard } from "@/components/site/PropertyCard";

const qo = queryOptions({
  queryKey: ["properties", "sale"],
  queryFn: () => listProperties({ data: { listingType: "sale" } }),
});

export const Route = createFileRoute("/buy")({
  head: () => ({
    meta: [
      { title: "Buy a Home in Sydney — Sarah Johnson Real Estate" },
      {
        name: "description",
        content:
          "Browse Sarah Johnson's curated portfolio of Sydney homes for sale — from Bondi beachfronts to Mosman estates.",
      },
      { property: "og:title", content: "Sydney Homes for Sale — Sarah Johnson Real Estate" },
      {
        property: "og:description",
        content: "Find your next Sydney home with a specialist who knows every street.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(qo),
  component: Buy,
});

function Buy() {
  const { data } = useSuspenseQuery(qo);
  return (
    <>
      <Hero
        title="Buy a home in Sydney"
        subtitle="Hand-picked homes from a specialist who treats your search like her own."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.map((p) => (
            <PropertyCard key={p.id} p={p as never} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/contact"
            className="inline-flex h-12 items-center rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground"
          >
            Looking for something specific?
          </Link>
        </div>
      </section>
    </>
  );
}

function Hero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs tracking-[0.4em] text-gold uppercase">Buy</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl">{title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>
      </div>
    </section>
  );
}
