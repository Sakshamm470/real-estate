import { Link } from "@tanstack/react-router";
import { Bed, Bath, Maximize, MapPin } from "lucide-react";
import { formatPrice } from "@/lib/format";

type Property = {
  slug: string;
  title: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  listing_type: "sale" | "rent";
  images: unknown;
  featured?: boolean;
};

export function PropertyCard({ p }: { p: Property }) {
  const images = Array.isArray(p.images) ? (p.images as string[]) : [];
  const img =
    images[0] ??
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80";
  return (
    <Link
      to="/properties/$slug"
      params={{ slug: p.slug }}
      className="group block overflow-hidden rounded-2xl border border-border bg-card transition hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          loading="lazy"
          src={img}
          alt={p.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full bg-background/90 px-3 py-1 text-xs font-medium backdrop-blur">
            {p.listing_type === "rent" ? "For Rent" : "For Sale"}
          </span>
          {p.featured && (
            <span className="rounded-full bg-gold px-3 py-1 text-xs font-medium text-gold-foreground">
              Featured
            </span>
          )}
        </div>
        <div className="absolute bottom-4 right-4 rounded-full bg-primary/90 px-4 py-1.5 font-display text-base text-primary-foreground backdrop-blur">
          {formatPrice(p.price, p.listing_type)}
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl leading-tight transition group-hover:text-gold">
          {p.title}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          {p.location}
        </p>
        <div className="mt-4 flex items-center gap-4 border-t border-border pt-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Bed className="h-4 w-4 text-gold" />
            {p.bedrooms}
          </span>
          <span className="flex items-center gap-1">
            <Bath className="h-4 w-4 text-gold" />
            {p.bathrooms}
          </span>
          <span className="flex items-center gap-1">
            <Maximize className="h-4 w-4 text-gold" />
            {p.area}m²
          </span>
        </div>
      </div>
    </Link>
  );
}
