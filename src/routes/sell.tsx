import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/sell")({
  head: () => ({
    meta: [
      { title: "Sell Your Sydney Home — Sarah Johnson Real Estate" },
      {
        name: "description",
        content:
          "Book a free, confidential property valuation with Sydney specialist Sarah Johnson. Average 18 days on market, record prices.",
      },
      { property: "og:title", content: "Sell with Sarah Johnson — Sydney Property Specialist" },
      {
        property: "og:description",
        content: "Free valuation, bespoke marketing, and the discreet network buyers trust.",
      },
    ],
  }),
  component: Sell,
});

const steps = [
  {
    t: "Discovery call",
    d: "A confidential 15-minute conversation about your goals, timing, and ideal outcome.",
  },
  {
    t: "Strategic appraisal",
    d: "Data-led pricing using the most recent comparable sales — not a guess.",
  },
  {
    t: "Bespoke marketing",
    d: "Hand-styled photography, social campaigns, and access to my off-market buyer database.",
  },
  {
    t: "Negotiation & sale",
    d: "Calm, strategic negotiation. Most homes sold within 18 days at or above expectation.",
  },
];

function Sell() {
  return (
    <>
      <section className="relative pt-32 pb-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs tracking-[0.4em] text-gold uppercase">Sell</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">A better way to sell your home</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Discreet. Data-driven. Designed around your timeline.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs tracking-[0.4em] text-gold uppercase">My process</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              Four steps. One exceptional result.
            </h2>
            <div className="mt-8 space-y-6">
              {steps.map((s, i) => (
                <div key={s.t} className="flex gap-4">
                  <div className="flex-none">
                    <div className="grid h-10 w-10 place-items-center rounded-full border border-gold font-display text-gold">
                      {i + 1}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-xl">{s.t}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 space-y-3 rounded-2xl border border-border bg-secondary/50 p-6">
              {[
                "Free, no-obligation appraisal within 48 hours",
                "Access to qualified off-market buyers",
                "Premium styling & photography included",
              ].map((b) => (
                <div key={b} className="flex gap-2 text-sm">
                  <CheckCircle2 className="h-5 w-5 flex-none text-gold" />
                  {b}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <h3 className="font-display text-2xl">Request your free valuation</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Sarah personally reviews every request within 24 hours.
            </p>
            <div className="mt-6">
              <LeadForm source="sell" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
