import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getNeighborhoods } from "@/lib/site.functions";
import { formatPrice } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/admin/neighborhoods")({
  component: HoodsAdmin,
});

function HoodsAdmin() {
  const fetcher = useServerFn(getNeighborhoods);
  const q = useQuery({ queryKey: ["admin-hoods"], queryFn: () => fetcher() });
  return (
    <div className="p-6">
      <p className="text-xs tracking-[0.4em] text-gold uppercase">Manage</p>
      <h1 className="mt-2 font-display text-3xl">Neighborhoods</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(q.data ?? []).map(
          (h: {
            id: string;
            name: string;
            description: string;
            hero_image: string;
            median_price: number | null;
          }) => (
            <div key={h.id} className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="aspect-video">
                <img src={h.hero_image} alt={h.name} className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <div className="font-display text-xl">{h.name}</div>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{h.description}</p>
                {h.median_price && (
                  <div className="mt-2 text-xs text-gold">
                    Median {formatPrice(Number(h.median_price))}
                  </div>
                )}
              </div>
            </div>
          ),
        )}
      </div>
    </div>
  );
}
