import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { listProperties } from "@/lib/properties.functions";
import { PropertyCard } from "@/components/site/PropertyCard";

const qo = queryOptions({
  queryKey: ["properties", "rent"],
  queryFn: () => listProperties({ data: { listingType: "rent" } }),
});

export const Route = createFileRoute("/rent")({
  head: () => ({
    meta: [
      { title: "Rent in Sydney — Sarah Johnson Real Estate" },
      {
        name: "description",
        content: "Premium Sydney rentals across Bondi, Mosman, Manly and the Eastern Suburbs.",
      },
      { property: "og:title", content: "Sydney Rentals — Sarah Johnson Real Estate" },
      {
        property: "og:description",
        content:
          "Find your next Sydney rental with a specialist who matches you to the right home.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(qo),
  component: Rent,
});

function Rent() {
  const { data } = useSuspenseQuery(qo);
  return (
    <>
      <section className="relative pt-32 pb-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs tracking-[0.4em] text-gold uppercase">Rent</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Premium rentals across Sydney</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Short and long-term homes, vetted and presentation-ready.
          </p>
        </div>
      </section>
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
