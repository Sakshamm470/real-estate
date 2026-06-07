import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { useSiteSettings } from "@/hooks/use-site-settings";

export function Footer() {
  const { data: s } = useSiteSettings();
  return (
    <footer className="mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-gold font-display text-lg text-gold">
                S
              </span>
              <div>
                <div className="font-display text-lg">{s?.agent_name ?? "Sarah Johnson"}</div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-primary-foreground/60">
                  {s?.agent_tagline ?? "Sydney Specialist"}
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-primary-foreground/70">
              Sydney's trusted personal real estate specialist — discreet, data-driven, and on your
              side.
            </p>
            <div className="mt-5 flex gap-3">
              {s?.instagram_url && (
                <a
                  href={s.instagram_url}
                  className="grid h-9 w-9 place-items-center rounded-full border border-primary-foreground/20 hover:border-gold hover:text-gold"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {s?.facebook_url && (
                <a
                  href={s.facebook_url}
                  className="grid h-9 w-9 place-items-center rounded-full border border-primary-foreground/20 hover:border-gold hover:text-gold"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              )}
              {s?.linkedin_url && (
                <a
                  href={s.linkedin_url}
                  className="grid h-9 w-9 place-items-center rounded-full border border-primary-foreground/20 hover:border-gold hover:text-gold"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link to="/buy" className="hover:text-gold">
                  Buy
                </Link>
              </li>
              <li>
                <Link to="/sell" className="hover:text-gold">
                  Sell
                </Link>
              </li>
              <li>
                <Link to="/rent" className="hover:text-gold">
                  Rent
                </Link>
              </li>
              <li>
                <Link to="/properties" className="hover:text-gold">
                  All listings
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold">
                  About
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
              {s?.phone && (
                <li className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-4 w-4 text-gold" />
                  {s.phone}
                </li>
              )}
              {s?.email && (
                <li className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 text-gold" />
                  {s.email}
                </li>
              )}
              {s?.address && (
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 text-gold" />
                  {s.address}
                </li>
              )}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Get in touch
            </h4>
            <p className="mt-4 text-sm text-primary-foreground/70">
              Ready to make your next move? Schedule a confidential consultation.
            </p>
            <Link
              to="/contact"
              className="mt-4 inline-flex h-11 items-center rounded-full bg-gold px-6 text-sm font-medium text-gold-foreground hover:opacity-90"
            >
              Book a call
            </Link>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-primary-foreground/10 pt-6 text-xs text-primary-foreground/50 md:flex-row md:justify-between">
          <div>
            © {new Date().getFullYear()} {s?.agent_name ?? "Sarah Johnson Real Estate"}. All rights
            reserved.
          </div>
          <div>Licensed Real Estate Agent · NSW</div>
        </div>
      </div>
    </footer>
  );
}
