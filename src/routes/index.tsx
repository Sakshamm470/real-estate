import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { Award, Star, ArrowRight, TrendingUp } from "lucide-react";
import {
  getSiteSettings,
  getNeighborhoods,
  getRecentSales,
  getTestimonials,
} from "@/lib/site.functions";
import { listProperties } from "@/lib/properties.functions";
import { PropertyCard } from "@/components/site/PropertyCard";
import { MortgageCalculator } from "@/components/site/MortgageCalculator";
import { LeadForm } from "@/components/site/LeadForm";
import { formatPrice, formatDate } from "@/lib/format";

const settingsQO = queryOptions({ queryKey: ["site_settings"], queryFn: () => getSiteSettings() });
const hoodsQO = queryOptions({ queryKey: ["neighborhoods"], queryFn: () => getNeighborhoods() });
const salesQO = queryOptions({ queryKey: ["recent_sales"], queryFn: () => getRecentSales() });
const testimonialsQO = queryOptions({
  queryKey: ["testimonials"],
  queryFn: () => getTestimonials(),
});
const featuredQO = queryOptions({
  queryKey: ["featured"],
  queryFn: () => listProperties({ data: { featured: true, limit: 6 } }),
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sarah Johnson Real Estate — Sydney Property Specialist" },
      {
        name: "description",
        content:
          "Sydney's trusted personal real estate agent. Browse luxury homes, recent sales, and book a confidential valuation with Sarah Johnson.",
      },
      { property: "og:title", content: "Sarah Johnson Real Estate — Sydney Property Specialist" },
      {
        property: "og:description",
        content: "Luxury Sydney property — Bondi, Mosman, Paddington, Double Bay and beyond.",
      },
      {
        property: "og:image",
        content:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(settingsQO),
      context.queryClient.ensureQueryData(hoodsQO),
      context.queryClient.ensureQueryData(salesQO),
      context.queryClient.ensureQueryData(testimonialsQO),
      context.queryClient.ensureQueryData(featuredQO),
    ]);
  },
  component: Home,
});

function Home() {
  const { data: s } = useSuspenseQuery(settingsQO);
  const { data: hoods } = useSuspenseQuery(hoodsQO);
  const { data: sales } = useSuspenseQuery(salesQO);
  const { data: testimonials } = useSuspenseQuery(testimonialsQO);
  const { data: featured } = useSuspenseQuery(featuredQO);

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[100vh] overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img src={s.hero_image ?? ""} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-black/70" />
        </div>
        <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl flex-col items-start justify-center px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-up text-xs tracking-[0.4em] text-gold uppercase">
            Sydney Property Specialist
          </p>
          <h1 className="animate-fade-up-delay-1 mt-4 max-w-3xl font-display text-5xl text-white sm:text-6xl lg:text-7xl">
            Sydney's most coveted homes — sold with care.
          </h1>
          <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-lg text-white/80">
            With {s.stat_years_experience}+ years guiding Sydney's most discerning buyers and
            sellers, {s.agent_name.split(" ")[0]} delivers results that quietly speak for
            themselves.
          </p>
          <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap gap-3">
            <Link
              to="/properties"
              className="inline-flex h-12 items-center rounded-full bg-gold px-7 text-sm font-medium text-gold-foreground hover:opacity-90"
            >
              Explore listings <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              to="/sell"
              className="inline-flex h-12 items-center rounded-full border border-white/40 bg-white/10 px-7 text-sm font-medium text-white backdrop-blur hover:bg-white/20"
            >
              Get a free valuation
            </Link>
          </div>
          {/* Stats */}
          <div className="animate-fade-up-delay-3 mt-16 grid w-full max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
            <Stat n={`${s.stat_properties_sold}+`} l="Properties sold" />
            <Stat n={`$${s.stat_volume_million}M+`} l="Sales volume" />
            <Stat n={`${s.stat_happy_clients}+`} l="Happy clients" />
            <Stat n={`${s.stat_years_experience}`} l="Years in Sydney" />
          </div>
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <Section eyebrow="Featured Properties" title="Hand-picked homes available now">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <PropertyCard key={p.id} p={p as never} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/properties"
            className="inline-flex h-12 items-center rounded-full border border-primary px-7 text-sm font-medium hover:bg-primary hover:text-primary-foreground"
          >
            See all listings
          </Link>
        </div>
      </Section>

      {/* NEIGHBORHOODS */}
      <Section
        eyebrow="Featured Neighborhoods"
        title="Sydney suburbs Sarah knows intimately"
        bg="bg-secondary/50"
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {hoods.slice(0, 6).map((h) => (
            <Link
              key={h.id}
              to="/neighborhoods/$slug"
              params={{ slug: h.slug }}
              className="group relative aspect-[5/6] overflow-hidden rounded-2xl"
            >
              <img
                src={h.hero_image}
                alt={h.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <div className="text-xs tracking-[0.3em] text-gold uppercase">
                  {h.properties_count} listings
                </div>
                <div className="mt-1 font-display text-3xl">{h.name}</div>
                {h.median_price && (
                  <div className="mt-1 text-sm text-white/70">
                    Median {formatPrice(Number(h.median_price))}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* RECENT SALES */}
      <Section eyebrow="Recent Sales" title="Sold by Sarah">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sales.map((sale) => (
            <div key={sale.id} className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="relative aspect-[4/3]">
                <img
                  src={sale.image}
                  alt={sale.address}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-medium text-gold-foreground">
                  SOLD
                </span>
              </div>
              <div className="p-5">
                <div className="font-display text-2xl">{formatPrice(Number(sale.price))}</div>
                <div className="mt-1 text-sm text-muted-foreground">{sale.address}</div>
                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span>
                    {sale.beds} bed · {sale.baths} bath
                  </span>
                  <span>{formatDate(sale.sold_at)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* MORTGAGE CALCULATOR */}
      <Section
        eyebrow="Mortgage Calculator"
        title="See what your dream home costs"
        bg="bg-secondary/50"
      >
        <MortgageCalculator />
      </Section>

      {/* GOOGLE REVIEWS / TESTIMONIALS */}
      <Section eyebrow="Client Stories" title="What clients say">
        <div className="mb-10 flex items-center justify-center gap-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="h-6 w-6 fill-gold text-gold" />
            ))}
          </div>
          <span className="font-display text-xl">4.9</span>
          <span className="text-sm text-muted-foreground">
            from {testimonials.length * 12}+ reviews
          </span>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 6).map((t) => (
            <div key={t.id} className="rounded-2xl border border-border bg-card p-6">
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed">"{t.review}"</p>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                {t.image && (
                  <img
                    src={t.image}
                    alt={t.customer_name}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                )}
                <div>
                  <div className="text-sm font-medium">{t.customer_name}</div>
                  {t.customer_role && (
                    <div className="text-xs text-muted-foreground">{t.customer_role}</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section bg="bg-primary text-primary-foreground">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs tracking-[0.4em] text-gold uppercase">Ready to move?</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">
              A confidential 15-minute call with {s.agent_name.split(" ")[0]}.
            </h2>
            <p className="mt-4 text-primary-foreground/70">
              No pressure. Just a frank conversation about your goals and what's possible in today's
              market.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              <Highlight
                icon={<Award className="text-gold" />}
                title="Award-winning"
                sub="Top 1% nationally"
              />
              <Highlight
                icon={<TrendingUp className="text-gold" />}
                title="Record prices"
                sub="On-market & off"
              />
              <Highlight
                icon={<Star className="text-gold" />}
                title="5★ rated"
                sub="By every client"
              />
            </div>
          </div>
          <div className="rounded-2xl bg-background p-6 text-foreground sm:p-8">
            <h3 className="font-display text-2xl">Start the conversation</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Sarah personally replies to every enquiry.
            </p>
            <div className="mt-6">
              <LeadForm source="home" />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <div className="font-display text-3xl text-gold sm:text-4xl">{n}</div>
      <div className="mt-1 text-xs uppercase tracking-[0.2em] text-white/70">{l}</div>
    </div>
  );
}
function Highlight({ icon, title, sub }: { icon: React.ReactNode; title: string; sub: string }) {
  return (
    <div>
      <div className="grid h-10 w-10 place-items-center rounded-full border border-gold/40">
        {icon}
      </div>
      <div className="mt-3 font-medium">{title}</div>
      <div className="text-xs text-primary-foreground/60">{sub}</div>
    </div>
  );
}
function Section({
  eyebrow,
  title,
  children,
  bg = "",
}: {
  eyebrow?: string;
  title?: string;
  children: React.ReactNode;
  bg?: string;
}) {
  return (
    <section className={`py-20 sm:py-28 ${bg}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {(eyebrow || title) && (
          <div className="mb-12 text-center">
            {eyebrow && <p className="text-xs tracking-[0.4em] text-gold uppercase">{eyebrow}</p>}
            {title && <h2 className="mt-3 font-display text-4xl sm:text-5xl">{title}</h2>}
            <div className="mx-auto mt-4 gold-hairline w-32" />
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
