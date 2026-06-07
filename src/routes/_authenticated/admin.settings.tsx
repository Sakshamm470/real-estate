import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getSiteSettings } from "@/lib/site.functions";
import { updateSiteSettings } from "@/lib/admin.functions";

export const Route = createFileRoute("/_authenticated/admin/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const fetcher = useServerFn(getSiteSettings);
  const saver = useServerFn(updateSiteSettings);
  const q = useQuery({ queryKey: ["admin-settings"], queryFn: () => fetcher() });
  const [f, setF] = useState<Record<string, unknown> | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (q.data && !f) setF(q.data as never);
  }, [q.data, f]);

  if (!f) return <div className="p-8">Loading…</div>;

  const set = (k: string, v: unknown) => setF({ ...f, [k]: v });

  async function save() {
    if (!f) return;
    setSaving(true);
    try {
      await saver({
        data: {
          ...(f as Record<string, unknown>),
          stat_properties_sold: Number(f.stat_properties_sold),
          stat_happy_clients: Number(f.stat_happy_clients),
          stat_years_experience: Number(f.stat_years_experience),
          stat_volume_million: Number(f.stat_volume_million),
          map_lat: Number(f.map_lat),
          map_lng: Number(f.map_lng),
        } as never,
      });
      toast.success("Saved — refresh to see changes everywhere.");
    } catch (err) {
      console.error(err);
      toast.error("Couldn't save settings");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="p-6">
      <p className="text-xs tracking-[0.4em] text-gold uppercase">Site Settings</p>
      <h1 className="mt-2 font-display text-3xl">White-label your site</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Change the agent name, branding, colors, and contact details — all without touching code.
      </p>

      <div className="mt-8 space-y-8">
        <Card title="Identity">
          <Field label="Agent / Company name">
            <Input v={f.agent_name} onChange={(v) => set("agent_name", v)} />
          </Field>
          <Field label="Tagline">
            <Input v={f.agent_tagline} onChange={(v) => set("agent_tagline", v)} />
          </Field>
          <Field label="Bio (about page)" full>
            <Textarea v={f.agent_bio} onChange={(v) => set("agent_bio", v)} />
          </Field>
          <Field label="Agent photo URL" full>
            <Input v={f.agent_photo ?? ""} onChange={(v) => set("agent_photo", v)} />
          </Field>
          <Field label="Logo URL" full>
            <Input v={f.logo_url ?? ""} onChange={(v) => set("logo_url", v)} />
          </Field>
          <Field label="Hero image URL" full>
            <Input v={f.hero_image ?? ""} onChange={(v) => set("hero_image", v)} />
          </Field>
        </Card>

        <Card title="Brand colors">
          <Field label="Primary (hex)">
            <Input v={f.primary_color} onChange={(v) => set("primary_color", v)} />
          </Field>
          <Field label="Accent / gold (hex)">
            <Input v={f.accent_color} onChange={(v) => set("accent_color", v)} />
          </Field>
        </Card>

        <Card title="Contact">
          <Field label="Phone">
            <Input v={f.phone} onChange={(v) => set("phone", v)} />
          </Field>
          <Field label="Email">
            <Input v={f.email} onChange={(v) => set("email", v)} />
          </Field>
          <Field label="WhatsApp number (digits only)">
            <Input v={f.whatsapp_number} onChange={(v) => set("whatsapp_number", v)} />
          </Field>
          <Field label="City">
            <Input v={f.city} onChange={(v) => set("city", v)} />
          </Field>
          <Field label="Office address" full>
            <Input v={f.address} onChange={(v) => set("address", v)} />
          </Field>
          <Field label="Map latitude">
            <Input type="number" v={f.map_lat} onChange={(v) => set("map_lat", v)} />
          </Field>
          <Field label="Map longitude">
            <Input type="number" v={f.map_lng} onChange={(v) => set("map_lng", v)} />
          </Field>
          <Field label="Google Place ID (for reviews)" full>
            <Input v={f.google_place_id ?? ""} onChange={(v) => set("google_place_id", v)} />
          </Field>
        </Card>

        <Card title="Social">
          <Field label="Instagram URL" full>
            <Input v={f.instagram_url ?? ""} onChange={(v) => set("instagram_url", v)} />
          </Field>
          <Field label="Facebook URL" full>
            <Input v={f.facebook_url ?? ""} onChange={(v) => set("facebook_url", v)} />
          </Field>
          <Field label="LinkedIn URL" full>
            <Input v={f.linkedin_url ?? ""} onChange={(v) => set("linkedin_url", v)} />
          </Field>
        </Card>

        <Card title="Headline stats">
          <Field label="Properties sold">
            <Input
              type="number"
              v={f.stat_properties_sold}
              onChange={(v) => set("stat_properties_sold", v)}
            />
          </Field>
          <Field label="Happy clients">
            <Input
              type="number"
              v={f.stat_happy_clients}
              onChange={(v) => set("stat_happy_clients", v)}
            />
          </Field>
          <Field label="Years experience">
            <Input
              type="number"
              v={f.stat_years_experience}
              onChange={(v) => set("stat_years_experience", v)}
            />
          </Field>
          <Field label="Sales volume ($M)">
            <Input
              type="number"
              v={f.stat_volume_million}
              onChange={(v) => set("stat_volume_million", v)}
            />
          </Field>
        </Card>

        <button
          onClick={save}
          disabled={saving}
          className="inline-flex h-12 items-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save settings"}
        </button>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <h2 className="font-display text-xl">{title}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{children}</div>
    </div>
  );
}
function Field({
  label,
  children,
  full,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <div className="mb-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
      {children}
    </label>
  );
}
function Input({
  v,
  onChange,
  type = "text",
}: {
  v: unknown;
  onChange: (v: unknown) => void;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={(v as string | number | undefined) ?? ""}
      onChange={(e) => onChange(type === "number" ? +e.target.value : e.target.value)}
      className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
    />
  );
}
function Textarea({ v, onChange }: { v: unknown; onChange: (v: string) => void }) {
  return (
    <textarea
      value={(v as string | undefined) ?? ""}
      onChange={(e) => onChange(e.target.value)}
      rows={4}
      className="w-full rounded-md border border-input bg-background p-3 text-sm"
    />
  );
}
