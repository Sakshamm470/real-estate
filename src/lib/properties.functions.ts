import { createServerFn } from "@tanstack/react-start";
import { demoNeighborhoods, demoProperties, hasSupabaseServiceRole } from "@/lib/demo-data";
import { z } from "zod";

const ListInput = z
  .object({
    listingType: z.enum(["sale", "rent"]).optional(),
    neighborhood: z.string().optional(),
    featured: z.boolean().optional(),
    limit: z.number().int().min(1).max(100).optional(),
  })
  .optional();

export const listProperties = createServerFn({ method: "GET" })
  .validator((d: z.infer<typeof ListInput>) => ListInput.parse(d))
  .handler(async ({ data }) => {
    if (!hasSupabaseServiceRole()) {
      return demoProperties
        .filter((p) => !data?.listingType || p.listing_type === data.listingType)
        .filter((p) => !data?.neighborhood || p.neighborhood_slug === data.neighborhood)
        .filter((p) => !data?.featured || p.featured)
        .slice(0, data?.limit);
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let q = supabaseAdmin
      .from("properties")
      .select("*")
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false });
    if (data?.listingType) q = q.eq("listing_type", data.listingType);
    if (data?.neighborhood) q = q.eq("neighborhood_slug", data.neighborhood);
    if (data?.featured) q = q.eq("featured", true);
    if (data?.limit) q = q.limit(data.limit);
    const { data: rows, error } = await q;
    if (error) throw error;
    return rows ?? [];
  });

export const getProperty = createServerFn({ method: "GET" })
  .validator((d: { slug: string }) => z.object({ slug: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }) => {
    if (!hasSupabaseServiceRole()) {
      return demoProperties.find((p) => p.slug === data.slug) ?? null;
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("properties")
      .select("*")
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw error;
    return row;
  });

export const getNeighborhood = createServerFn({ method: "GET" })
  .validator((d: { slug: string }) => z.object({ slug: z.string().min(1).max(100) }).parse(d))
  .handler(async ({ data }) => {
    if (!hasSupabaseServiceRole()) {
      const hood = demoNeighborhoods.find((h) => h.slug === data.slug);
      if (!hood) return null;
      const properties = demoProperties.filter((p) => p.neighborhood_slug === data.slug);
      return { hood, properties };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: hood, error } = await supabaseAdmin
      .from("neighborhoods")
      .select("*")
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw error;
    if (!hood) return null;
    const { data: properties } = await supabaseAdmin
      .from("properties")
      .select("*")
      .eq("neighborhood_slug", data.slug)
      .order("featured", { ascending: false });
    return { hood, properties: properties ?? [] };
  });
