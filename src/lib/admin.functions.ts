import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";

const SettingsSchema = z.object({
  agent_name: z.string().min(1).max(120),
  agent_tagline: z.string().min(1).max(160),
  agent_bio: z.string().min(1).max(2000),
  agent_photo: z.string().url().or(z.literal("")).nullable(),
  logo_url: z.string().url().or(z.literal("")).nullable(),
  hero_image: z.string().url().or(z.literal("")).nullable(),
  primary_color: z.string().min(4).max(20),
  accent_color: z.string().min(4).max(20),
  phone: z.string().min(1).max(40),
  email: z.string().email().max(160),
  whatsapp_number: z.string().min(1).max(40),
  address: z.string().min(1).max(240),
  city: z.string().min(1).max(80),
  map_lat: z.number(),
  map_lng: z.number(),
  google_place_id: z.string().max(160).nullable(),
  instagram_url: z.string().url().or(z.literal("")).nullable(),
  facebook_url: z.string().url().or(z.literal("")).nullable(),
  linkedin_url: z.string().url().or(z.literal("")).nullable(),
  stat_properties_sold: z.number().int(),
  stat_happy_clients: z.number().int(),
  stat_years_experience: z.number().int(),
  stat_volume_million: z.number().int(),
});

export const updateSiteSettings = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: z.infer<typeof SettingsSchema>) => SettingsSchema.parse(d))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.from("site_settings").update(data).eq("id", 1);
    if (error) throw error;
    return { ok: true };
  });

export const deleteProperty = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { id: string }) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.from("properties").delete().eq("id", data.id);
    if (error) throw error;
    return { ok: true };
  });
