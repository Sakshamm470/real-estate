import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { listLeads, leadStats, updateLeadStatus } from "@/lib/leads.functions";
import { formatDate } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/admin/")({
  component: LeadsDashboard,
});

const STATUSES = [
  { value: "new", label: "New", color: "bg-blue-500/15 text-blue-700" },
  { value: "contacted", label: "Contacted", color: "bg-amber-500/15 text-amber-700" },
  { value: "interested", label: "Interested", color: "bg-purple-500/15 text-purple-700" },
  { value: "closed_won", label: "Closed (Won)", color: "bg-emerald-500/15 text-emerald-700" },
  { value: "closed_lost", label: "Closed (Lost)", color: "bg-gray-500/15 text-gray-700" },
];

function LeadsDashboard() {
  const fetchLeads = useServerFn(listLeads);
  const fetchStats = useServerFn(leadStats);
  const updateStatus = useServerFn(updateLeadStatus);
  const qc = useQueryClient();
  const [filter, setFilter] = useState("all");

  const stats = useQuery({ queryKey: ["lead-stats"], queryFn: () => fetchStats() });
  const leads = useQuery({ queryKey: ["leads"], queryFn: () => fetchLeads() });

  async function setStatus(id: string, status: string) {
    try {
      await updateStatus({ data: { id, status } });
      toast.success("Status updated");
      qc.invalidateQueries({ queryKey: ["leads"] });
      qc.invalidateQueries({ queryKey: ["lead-stats"] });
    } catch {
      toast.error("Couldn't update status");
    }
  }

  const filtered = (leads.data ?? []).filter(
    (l: { status: string }) => filter === "all" || l.status === filter,
  );

  return (
    <div className="p-6">
      <div>
        <p className="text-xs tracking-[0.4em] text-gold uppercase">Dashboard</p>
        <h1 className="mt-2 font-display text-3xl">Lead Management</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track every enquiry from first contact to closed deal.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Total leads" value={stats.data?.total ?? 0} />
        <StatCard label="New today" value={stats.data?.new_today ?? 0} highlight />
        <StatCard label="Contacted" value={stats.data?.contacted ?? 0} />
        <StatCard label="Interested" value={stats.data?.interested ?? 0} />
        <StatCard label="Closed won" value={stats.data?.closed_won ?? 0} />
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        <FilterChip current={filter} setF={setFilter} value="all" label="All" />
        {STATUSES.map((s) => (
          <FilterChip
            key={s.value}
            current={filter}
            setF={setFilter}
            value={s.value}
            label={s.label}
          />
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
        {leads.isLoading && (
          <div className="p-8 text-center text-sm text-muted-foreground">Loading leads…</div>
        )}
        {!leads.isLoading && filtered.length === 0 && (
          <div className="p-12 text-center text-sm text-muted-foreground">
            No leads yet. They'll appear here in real-time as visitors enquire.
          </div>
        )}
        {filtered.length > 0 && (
          <div className="divide-y divide-border">
            {filtered.map(
              (l: {
                id: string;
                name: string;
                email: string;
                phone: string | null;
                message: string;
                status: string;
                source: string;
                created_at: string;
                properties?: { title: string; slug: string } | null;
              }) => (
                <div key={l.id} className="grid gap-3 p-5 md:grid-cols-[1fr_auto] md:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-lg">{l.name}</span>
                      <span className="text-xs text-muted-foreground">{l.email}</span>
                      {l.phone && (
                        <span className="text-xs text-muted-foreground">· {l.phone}</span>
                      )}
                      <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] uppercase tracking-widest">
                        {l.source}
                      </span>
                    </div>
                    {l.properties && (
                      <div className="mt-1 text-xs text-gold">Re: {l.properties.title}</div>
                    )}
                    <p className="mt-2 text-sm text-muted-foreground">{l.message}</p>
                    <div className="mt-2 text-xs text-muted-foreground">
                      {formatDate(l.created_at)}
                    </div>
                  </div>
                  <select
                    value={l.status}
                    onChange={(e) => setStatus(l.id, e.target.value)}
                    className="h-10 rounded-md border border-input bg-background px-3 text-sm"
                  >
                    {STATUSES.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
              ),
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number | string | bigint;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-5 ${highlight ? "border-gold bg-gold/5" : "border-border bg-card"}`}
    >
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-2 font-display text-3xl">{String(value)}</div>
    </div>
  );
}
function FilterChip({
  current,
  setF,
  value,
  label,
}: {
  current: string;
  setF: (v: string) => void;
  value: string;
  label: string;
}) {
  const active = current === value;
  return (
    <button
      onClick={() => setF(value)}
      className={`rounded-full border px-4 py-1.5 text-xs ${active ? "border-gold bg-gold text-gold-foreground" : "border-border bg-background"}`}
    >
      {label}
    </button>
  );
}
