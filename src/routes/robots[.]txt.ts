import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /auth\n`, {
          headers: { "content-type": "text/plain" },
        }),
    },
  },
});
