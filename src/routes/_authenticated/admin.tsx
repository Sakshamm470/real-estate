import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LayoutDashboard, Home, Users, MapPin, Star, Settings, LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useServerFn } from "@tanstack/react-start";
import { isAdmin } from "@/lib/leads.functions";

export const Route = createFileRoute("/_authenticated/admin")({
  component: AdminLayout,
});

const navItems = [
  { to: "/admin", label: "Leads", icon: LayoutDashboard },
  { to: "/admin/properties", label: "Properties", icon: Home },
  { to: "/admin/neighborhoods", label: "Neighborhoods", icon: MapPin },
  { to: "/admin/testimonials", label: "Testimonials", icon: Star },
  { to: "/admin/settings", label: "Site Settings", icon: Settings },
];

function AdminLayout() {
  const nav = useNavigate();
  const check = useServerFn(isAdmin);
  const [ok, setOk] = useState<boolean | null>(null);

  useEffect(() => {
    check()
      .then((r) => setOk(r.isAdmin))
      .catch(() => setOk(false));
  }, [check]);

  async function signOut() {
    await supabase.auth.signOut();
    nav({ to: "/auth" });
  }

  if (ok === null)
    return <div className="grid min-h-screen place-items-center pt-20">Checking permissions…</div>;
  if (!ok)
    return (
      <div className="grid min-h-screen place-items-center pt-20 px-4">
        <div className="max-w-md rounded-2xl border border-border bg-card p-8 text-center">
          <p className="text-xs tracking-[0.4em] text-gold uppercase">Restricted</p>
          <h1 className="mt-2 font-display text-3xl">Admin access required</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Your account doesn't have the admin role. Ask your developer to grant access.
          </p>
          <button
            onClick={signOut}
            className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm text-primary-foreground"
          >
            Sign out
          </button>
        </div>
      </div>
    );

  return (
    <div className="flex min-h-screen pt-20">
      <aside className="hidden w-64 flex-none border-r border-border bg-card lg:block">
        <div className="p-6">
          <p className="text-xs tracking-[0.4em] text-gold uppercase">Admin</p>
          <h2 className="mt-2 font-display text-xl">Dashboard</h2>
        </div>
        <nav className="space-y-1 px-3">
          {navItems.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/admin" }}
              className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm hover:bg-secondary [&.active]:bg-secondary [&.active]:text-gold"
            >
              <n.icon className="h-4 w-4" />
              {n.label}
            </Link>
          ))}
          <button
            onClick={signOut}
            className="mt-6 flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </nav>
      </aside>
      <div className="flex-1 overflow-x-hidden">
        <div className="border-b border-border bg-background/80 px-6 py-3 lg:hidden">
          <div className="flex gap-3 overflow-x-auto">
            {navItems.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/admin" }}
                className="whitespace-nowrap rounded-full border border-border px-4 py-1.5 text-xs [&.active]:border-gold [&.active]:text-gold"
              >
                {n.label}
              </Link>
            ))}
          </div>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
