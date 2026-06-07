import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Star } from "lucide-react";
import { getTestimonials } from "@/lib/site.functions";

export const Route = createFileRoute("/_authenticated/admin/testimonials")({
  component: TestimonialsAdmin,
});

function TestimonialsAdmin() {
  const fetcher = useServerFn(getTestimonials);
  const q = useQuery({ queryKey: ["admin-testimonials"], queryFn: () => fetcher() });
  return (
    <div className="p-6">
      <p className="text-xs tracking-[0.4em] text-gold uppercase">Manage</p>
      <h1 className="mt-2 font-display text-3xl">Testimonials</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {(q.data ?? []).map(
          (t: {
            id: string;
            customer_name: string;
            customer_role: string | null;
            review: string;
            rating: number;
            image: string | null;
          }) => (
            <div key={t.id} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-3 text-sm">"{t.review}"</p>
              <div className="mt-4 text-xs text-muted-foreground">
                — {t.customer_name}
                {t.customer_role && `, ${t.customer_role}`}
              </div>
            </div>
          ),
        )}
      </div>
    </div>
  );
}
