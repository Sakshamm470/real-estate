import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { submitLead } from "@/lib/leads.functions";

export function LeadForm({
  source = "contact",
  propertyId,
  compact = false,
}: {
  source?: "property" | "contact" | "sell" | "valuation" | "home";
  propertyId?: string;
  compact?: boolean;
}) {
  const submit = useServerFn(submitLead);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setLoading(true);
    try {
      await submit({
        data: {
          name: String(fd.get("name") ?? ""),
          email: String(fd.get("email") ?? ""),
          phone: String(fd.get("phone") ?? ""),
          message: String(fd.get("message") ?? ""),
          source,
          property_id: propertyId,
        },
      });
      toast.success("Thanks — Sarah will be in touch shortly.");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      console.error(err);
      toast.error("Couldn't send your message. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className={compact ? "" : "grid gap-4 sm:grid-cols-2"}>
        <input
          required
          name="name"
          placeholder="Your name"
          className="h-12 w-full rounded-md border border-input bg-background px-4 text-sm"
        />
        <input
          required
          name="email"
          type="email"
          placeholder="Email address"
          className="h-12 w-full rounded-md border border-input bg-background px-4 text-sm"
        />
      </div>
      <input
        name="phone"
        placeholder="Phone (optional)"
        className="h-12 w-full rounded-md border border-input bg-background px-4 text-sm"
      />
      <textarea
        required
        name="message"
        rows={4}
        placeholder="How can Sarah help you?"
        className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm"
      />
      <button
        disabled={loading}
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-60"
      >
        {loading ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
