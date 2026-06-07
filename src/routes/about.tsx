import { createFileRoute } from "@tanstack/react-router";
import { useSiteSettings } from "@/hooks/use-site-settings";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Sarah — Sarah Johnson Real Estate" },
      {
        name: "description",
        content:
          "Meet Sarah Johnson, Sydney's trusted personal real estate specialist with 12+ years guiding buyers and sellers across the Eastern Suburbs and North Shore.",
      },
      { property: "og:title", content: "About Sarah Johnson" },
      { property: "og:description", content: "Sydney property, personally." },
    ],
  }),
  component: About,
});

function About() {
  const { data: s } = useSiteSettings();
  return (
    <>
      <section className="pt-32 pb-12">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs tracking-[0.4em] text-gold uppercase">About</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Sydney property, personally.</h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {s?.agent_photo && (
            <img
              src={s.agent_photo}
              alt={s.agent_name}
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
          )}
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">
              Hi, I'm {s?.agent_name?.split(" ")[0] ?? "Sarah"}.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{s?.agent_bio}</p>
            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-border pt-8">
              <div>
                <div className="font-display text-3xl text-gold">{s?.stat_properties_sold}+</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  Sold
                </div>
              </div>
              <div>
                <div className="font-display text-3xl text-gold">${s?.stat_volume_million}M+</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  Volume
                </div>
              </div>
              <div>
                <div className="font-display text-3xl text-gold">{s?.stat_years_experience}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  Years
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
