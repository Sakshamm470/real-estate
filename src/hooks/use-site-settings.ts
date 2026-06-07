import { useQuery } from "@tanstack/react-query";
import { getSiteSettings } from "@/lib/site.functions";

export function useSiteSettings() {
  return useQuery({
    queryKey: ["site_settings"],
    queryFn: () => getSiteSettings(),
    staleTime: 1000 * 60 * 5,
  });
}
