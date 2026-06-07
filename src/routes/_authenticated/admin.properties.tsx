import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Trash2, ExternalLink } from "lucide-react";
import { listProperties } from "@/lib/properties.functions";
import { deleteProperty } from "@/lib/admin.functions";
import { formatPrice } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/admin/properties")({
  component: PropsAdmin,
});

function PropsAdmin() {
  const fetcher = useServerFn(listProperties);
  const del = useServerFn(deleteProperty);
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["admin-properties"], queryFn: () => fetcher({ data: {} }) });

  async function remove(id: string) {
    if (!confirm("Delete this property?")) return;
    try {
      await del({ data: { id } });
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["admin-properties"] });
    } catch {
      toast.error("Couldn't delete");
    }
  }

  return (
    <div className="p-6">
      <p className="text-xs tracking-[0.4em] text-gold uppercase">Manage</p>
      <h1 className="mt-2 font-display text-3xl">Properties</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {q.data?.length ?? 0} listings · add new properties directly in the database for now.
      </p>
      <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
        <div className="divide-y divide-border">
          {(q.data ?? []).map(
            (p: {
              id: string;
              title: string;
              slug: string;
              price: number;
              listing_type: "sale" | "rent";
              location: string;
              featured: boolean;
            }) => (
              <div key={p.id} className="flex items-center gap-4 p-4">
                <div className="flex-1">
                  <div className="font-medium">
                    {p.title}{" "}
                    {p.featured && (
                      <span className="ml-2 rounded-full bg-gold/15 px-2 py-0.5 text-[10px] text-gold">
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {p.location} · {formatPrice(p.price, p.listing_type)}
                  </div>
                </div>
                <Link
                  to="/properties/$slug"
                  params={{ slug: p.slug }}
                  className="text-muted-foreground hover:text-gold"
                >
                  <ExternalLink className="h-4 w-4" />
                </Link>
                <button
                  onClick={() => remove(p.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
