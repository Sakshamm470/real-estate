import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { getNeighborhood } from "@/lib/properties.functions";
import { PropertyCard } from "@/components/site/PropertyCard";
import { formatPrice } from "@/lib/format";

export const Route = createFileRoute("/neighborhoods/$slug")({
  loader: async ({ context, params }) => {
    const qo = queryOptions({
      queryKey: ["neighborhood", params.slug],
      queryFn: () => getNeighborhood({ data: { slug: params.slug } }),
    });
    const data = await context.queryClient.ensureQueryData(qo);
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData }) => {
    const h = loaderData?.hood;
    return {
      meta: [
        { title: h ? `${h.name} Property — Sarah Johnson Real Estate` : "Neighborhood" },
        { name: "description", content: h?.description ?? "Sydney suburb" },
        { property: "og:title", content: h?.name ?? "" },
        { property: "og:description", content: h?.description ?? "" },
        ...(h?.hero_image ? [{ property: "og:image", content: h.hero_image }] : []),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="py-32 text-center">
      <h1 className="font-display text-3xl">Neighborhood not found</h1>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="py-32 text-center">
      <h1 className="font-display text-3xl">Error</h1>
      <p>{error.message}</p>
    </div>
  ),
  component: NeighborhoodPage,
});

function NeighborhoodPage() {
  const { hood, properties } = Route.useLoaderData();
  return (
    <>
      <section className="relative h-[60vh] min-h-[480px] overflow-hidden pt-20">
        <img
          src={hood.hero_image}
          alt={hood.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />
        <div className="relative mx-auto flex h-full max-w-7xl items-end px-4 pb-12 sm:px-6 lg:px-8">
          <div className="text-white">
            <p className="text-xs tracking-[0.4em] text-gold uppercase">Neighborhood</p>
            <h1 className="mt-2 font-display text-6xl">{hood.name}</h1>
            <p className="mt-3 max-w-2xl text-white/80">{hood.description}</p>
            {hood.median_price && (
              <p className="mt-4 text-sm text-white/70">
                Median price{" "}
                <span className="font-display text-gold">
                  {formatPrice(Number(hood.median_price))}
                </span>
              </p>
            )}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl">Homes in {hood.name}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {properties.map((p: { id: string }) => (
            <PropertyCard key={p.id} p={p as never} />
          ))}
        </div>
        {properties.length === 0 && (
          <p className="mt-8 text-muted-foreground">
            No active listings —{" "}
            <Link to="/contact" className="text-gold underline">
              talk to Sarah
            </Link>{" "}
            for off-market opportunities.
          </p>
        )}
      </section>
    </>
  );
}
