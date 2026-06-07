import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import { LeadForm } from "@/components/site/LeadForm";
import { useSiteSettings } from "@/hooks/use-site-settings";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Sarah — Sarah Johnson Real Estate" },
      {
        name: "description",
        content:
          "Get in touch with Sydney property specialist Sarah Johnson. Email, call, or WhatsApp — every enquiry receives a personal reply.",
      },
      { property: "og:title", content: "Contact Sarah Johnson" },
      { property: "og:description", content: "Sydney property, personally." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { data: s } = useSiteSettings();
  return (
    <>
      <section className="pt-32 pb-8">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs tracking-[0.4em] text-gold uppercase">Contact</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Let's talk</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Sarah personally reads and replies to every enquiry.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <Info icon={<Phone />} title="Call" value={s?.phone} href={`tel:${s?.phone}`} />
            <Info icon={<Mail />} title="Email" value={s?.email} href={`mailto:${s?.email}`} />
            <Info icon={<MapPin />} title="Office" value={s?.address} />
            {s?.map_lat && s?.map_lng && (
              <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-border">
                <iframe
                  title="Map"
                  className="h-full w-full"
                  loading="lazy"
                  src={`https://www.google.com/maps?q=${s.map_lat},${s.map_lng}&z=14&output=embed`}
                />
              </div>
            )}
          </div>
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <h3 className="font-display text-2xl">Send a message</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Reply within 24 hours, often sooner.
            </p>
            <div className="mt-6">
              <LeadForm source="contact" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Info({
  icon,
  title,
  value,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  value?: string | null;
  href?: string;
}) {
  if (!value) return null;
  const inner = (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 transition hover:border-gold">
      <div className="grid h-11 w-11 flex-none place-items-center rounded-full bg-secondary text-gold">
        {icon}
      </div>
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">{title}</div>
        <div className="mt-1 font-medium">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}
