import { createServerFn } from "@tanstack/react-start";
import {
  demoNeighborhoods,
  demoRecentSales,
  demoSiteSettings,
  demoTestimonials,
  hasSupabaseServiceRole,
} from "@/lib/demo-data";

export const getSiteSettings = createServerFn({ method: "GET" }).handler(async () => {
  if (!hasSupabaseServiceRole()) return demoSiteSettings;

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .single();
  if (error) throw error;
  return data;
});

export const getNeighborhoods = createServerFn({ method: "GET" }).handler(async () => {
  if (!hasSupabaseServiceRole()) return demoNeighborhoods;

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.from("neighborhoods").select("*").order("name");
  if (error) throw error;
  return data ?? [];
});

export const getRecentSales = createServerFn({ method: "GET" }).handler(async () => {
  if (!hasSupabaseServiceRole()) return demoRecentSales;

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("recent_sales")
    .select("*")
    .order("sold_at", { ascending: false })
    .limit(6);
  if (error) throw error;
  return data ?? [];
});

export const getTestimonials = createServerFn({ method: "GET" }).handler(async () => {
  if (!hasSupabaseServiceRole()) return demoTestimonials;

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("testimonials")
    .select("*")
    .eq("featured", true)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
});
