import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const base = new URL(request.url).origin;
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const [{ data: props }, { data: hoods }] = await Promise.all([
          supabaseAdmin.from("properties").select("slug, updated_at"),
          supabaseAdmin.from("neighborhoods").select("slug"),
        ]);
        const urls = [
          { loc: "/", priority: "1.0" },
          { loc: "/buy", priority: "0.9" },
          { loc: "/sell", priority: "0.9" },
          { loc: "/rent", priority: "0.9" },
          { loc: "/properties", priority: "0.8" },
          { loc: "/about", priority: "0.6" },
          { loc: "/contact", priority: "0.6" },
          ...(props ?? []).map((p: { slug: string }) => ({
            loc: `/properties/${p.slug}`,
            priority: "0.8",
          })),
          ...(hoods ?? []).map((h: { slug: string }) => ({
            loc: `/neighborhoods/${h.slug}`,
            priority: "0.7",
          })),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${base}${u.loc}</loc><priority>${u.priority}</priority></url>`).join("\n")}\n</urlset>`;
        return new Response(xml, { headers: { "content-type": "application/xml" } });
      },
    },
  },
});
