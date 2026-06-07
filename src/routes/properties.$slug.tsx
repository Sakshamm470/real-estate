import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { Bed, Bath, Maximize, MapPin, CheckCircle2 } from "lucide-react";
import { getProperty } from "@/lib/properties.functions";
import { formatPrice } from "@/lib/format";
import { LeadForm } from "@/components/site/LeadForm";
import { useSiteSettings } from "@/hooks/use-site-settings";

export const Route = createFileRoute("/properties/$slug")({
  loader: async ({ context, params }) => {
    const qo = queryOptions({
      queryKey: ["property", params.slug],
      queryFn: () => getProperty({ data: { slug: params.slug } }),
    });
    const p = await context.queryClient.ensureQueryData(qo);
    if (!p) throw notFound();
    return { p };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.p;
    const title = p ? `${p.title} — ${formatPrice(Number(p.price), p.listing_type)}` : "Property";
    const desc = p?.description?.slice(0, 160) ?? "Luxury Sydney property.";
    const img =
      Array.isArray(p?.images) && p!.images.length ? (p!.images as string[])[0] : undefined;
    return {
      meta: [
        { title: `${title} | Sarah Johnson Real Estate` },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        ...(img ? [{ property: "og:image", content: img }] : []),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="py-32 text-center">
      <h1 className="font-display text-3xl">Property not found</h1>
      <Link to="/properties" className="mt-4 inline-block text-gold underline">
        View all listings
      </Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="py-32 text-center">
      <h1 className="font-display text-3xl">Couldn't load this property</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
    </div>
  ),
  component: PropertyPage,
});

function PropertyPage() {
  const { p } = Route.useLoaderData();
  const { data: s } = useSiteSettings();
  const images = (Array.isArray(p.images) ? p.images : []) as string[];
  const features = (Array.isArray(p.features) ? p.features : []) as string[];

  const waNumber = s?.whatsapp_number?.replace(/\D/g, "");
  const waHref = waNumber
    ? `https://wa.me/${waNumber}?text=${encodeURIComponent(`Hi Sarah, I'm interested in ${p.title}.`)}`
    : undefined;

  return (
    <>
      <div className="pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Gallery */}
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl sm:col-span-2 sm:row-span-2 sm:aspect-square lg:aspect-[4/3]">
              <img src={images[0]} alt={p.title} className="h-full w-full object-cover" />
            </div>
            {images.slice(1, 5).map((src, i) => (
              <div key={i} className="aspect-[4/3] overflow-hidden rounded-2xl">
                <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">
                  {p.listing_type === "rent" ? "For Rent" : "For Sale"}
                </span>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">
                  {p.property_type}
                </span>
                {p.featured && (
                  <span className="rounded-full bg-gold px-3 py-1 text-xs font-medium text-gold-foreground">
                    Featured
                  </span>
                )}
              </div>
              <h1 className="mt-4 font-display text-4xl sm:text-5xl">{p.title}</h1>
              <p className="mt-2 flex items-center gap-1 text-muted-foreground">
                <MapPin className="h-4 w-4 text-gold" />
                {p.location}
              </p>
              <div className="mt-6 font-display text-4xl text-gold">
                {formatPrice(Number(p.price), p.listing_type)}
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl border border-border bg-card p-6">
                <Stat icon={<Bed className="h-5 w-5 text-gold" />} v={p.bedrooms} l="Bedrooms" />
                <Stat icon={<Bath className="h-5 w-5 text-gold" />} v={p.bathrooms} l="Bathrooms" />
                <Stat
                  icon={<Maximize className="h-5 w-5 text-gold" />}
                  v={`${p.area}m²`}
                  l="Internal"
                />
              </div>

              <h2 className="mt-12 font-display text-3xl">About this home</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{p.description}</p>

              {features.length > 0 && (
                <>
                  <h2 className="mt-12 font-display text-3xl">Features</h2>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-gold" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {p.lat && p.lng && (
                <>
                  <h2 className="mt-12 font-display text-3xl">Location</h2>
                  <div className="mt-4 aspect-[16/9] overflow-hidden rounded-2xl border border-border">
                    <iframe
                      title="Map"
                      className="h-full w-full"
                      loading="lazy"
                      src={`https://www.google.com/maps?q=${p.lat},${p.lng}&z=15&output=embed`}
                    />
                  </div>
                </>
              )}
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  {s?.agent_photo && (
                    <img
                      src={s.agent_photo}
                      alt={s.agent_name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <div className="font-display text-lg">{s?.agent_name ?? "Sarah Johnson"}</div>
                    <div className="text-xs text-muted-foreground">{s?.agent_tagline}</div>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  {waHref && (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[#25D366] text-xs font-medium text-white"
                    >
                      WhatsApp
                    </a>
                  )}
                  {s?.phone && (
                    <a
                      href={`tel:${s.phone}`}
                      className="inline-flex h-10 flex-1 items-center justify-center rounded-full border border-input text-xs font-medium"
                    >
                      Call
                    </a>
                  )}
                </div>
                <div className="my-6 gold-hairline" />
                <h3 className="font-display text-xl">Enquire about this home</h3>
                <div className="mt-4">
                  <LeadForm source="property" propertyId={p.id} compact />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}

function Stat({ icon, v, l }: { icon: React.ReactNode; v: number | string; l: string }) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center">{icon}</div>
      <div className="mt-2 font-display text-2xl">{v}</div>
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{l}</div>
    </div>
  );
}
