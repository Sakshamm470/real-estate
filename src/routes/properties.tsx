import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import { listProperties } from "@/lib/properties.functions";
import { PropertyCard } from "@/components/site/PropertyCard";

const qo = queryOptions({
  queryKey: ["properties", "all"],
  queryFn: () => listProperties({ data: {} }),
});

export const Route = createFileRoute("/properties")({
  head: () => ({
    meta: [
      { title: "All Listings — Sarah Johnson Real Estate" },
      {
        name: "description",
        content:
          "Browse every Sydney property currently represented by Sarah Johnson. Filter by suburb, price, type, and bedrooms.",
      },
      { property: "og:title", content: "All Listings — Sarah Johnson Real Estate" },
      {
        property: "og:description",
        content: "Sydney's most discerning portfolio of homes for sale and rent.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(qo),
  component: Properties,
});

function Properties() {
  const { data } = useSuspenseQuery(qo);
  const [type, setType] = useState<"all" | "sale" | "rent">("all");
  const [beds, setBeds] = useState<number>(0);
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () =>
      data.filter((p) => {
        if (type !== "all" && p.listing_type !== type) return false;
        if (beds > 0 && p.bedrooms < beds) return false;
        if (search && !`${p.title} ${p.location}`.toLowerCase().includes(search.toLowerCase()))
          return false;
        return true;
      }),
    [data, type, beds, search],
  );

  return (
    <>
      <section className="pt-32 pb-10">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs tracking-[0.4em] text-gold uppercase">Listings</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Every home, one place</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Filter by suburb, type, and bedrooms.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2 md:grid-cols-4">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search location or title"
            className="h-12 rounded-md border border-input bg-background px-4 text-sm"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value as "all" | "sale" | "rent")}
            className="h-12 rounded-md border border-input bg-background px-4 text-sm"
          >
            <option value="all">All listings</option>
            <option value="sale">For sale</option>
            <option value="rent">For rent</option>
          </select>
          <select
            value={beds}
            onChange={(e) => setBeds(+e.target.value)}
            className="h-12 rounded-md border border-input bg-background px-4 text-sm"
          >
            <option value={0}>Any bedrooms</option>
            <option value={1}>1+ beds</option>
            <option value={2}>2+ beds</option>
            <option value={3}>3+ beds</option>
            <option value={4}>4+ beds</option>
            <option value={5}>5+ beds</option>
          </select>
          <div className="grid h-12 place-items-center rounded-md bg-secondary text-sm font-medium">
            {filtered.length} results
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <PropertyCard key={p.id} p={p as never} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="py-12 text-center text-muted-foreground">
            No properties match your filters.
          </p>
        )}
      </section>
    </>
  );
}
