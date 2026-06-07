import { useState, useMemo } from "react";
import { formatPrice } from "@/lib/format";

export function MortgageCalculator() {
  const [price, setPrice] = useState(2_500_000);
  const [deposit, setDeposit] = useState(500_000);
  const [rate, setRate] = useState(6.1);
  const [term, setTerm] = useState(30);

  const monthly = useMemo(() => {
    const principal = Math.max(price - deposit, 0);
    const r = rate / 100 / 12;
    const n = term * 12;
    if (r === 0) return principal / n;
    const m = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return isFinite(m) ? m : 0;
  }, [price, deposit, rate, term]);

  const total = monthly * term * 12;
  const interest = total - (price - deposit);

  return (
    <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          <Field label="Property price" value={`$${price.toLocaleString()}`}>
            <input
              type="range"
              min={300_000}
              max={20_000_000}
              step={50_000}
              value={price}
              onChange={(e) => setPrice(+e.target.value)}
              className="w-full accent-[--color-gold]"
            />
          </Field>
          <Field label="Deposit" value={`$${deposit.toLocaleString()}`}>
            <input
              type="range"
              min={0}
              max={price}
              step={10_000}
              value={deposit}
              onChange={(e) => setDeposit(+e.target.value)}
              className="w-full accent-[--color-gold]"
            />
          </Field>
          <Field label="Interest rate" value={`${rate.toFixed(2)}%`}>
            <input
              type="range"
              min={1}
              max={12}
              step={0.05}
              value={rate}
              onChange={(e) => setRate(+e.target.value)}
              className="w-full accent-[--color-gold]"
            />
          </Field>
          <Field label="Loan term" value={`${term} years`}>
            <input
              type="range"
              min={5}
              max={30}
              step={1}
              value={term}
              onChange={(e) => setTerm(+e.target.value)}
              className="w-full accent-[--color-gold]"
            />
          </Field>
        </div>
        <div className="rounded-xl bg-primary p-8 text-primary-foreground">
          <div className="text-xs uppercase tracking-[0.3em] text-gold">Estimated monthly</div>
          <div className="mt-2 font-display text-5xl">{formatPrice(monthly)}</div>
          <div className="mt-6 space-y-3 text-sm">
            <Row label="Loan amount" value={formatPrice(Math.max(price - deposit, 0))} />
            <Row label="Total interest" value={formatPrice(interest)} />
            <Row label="Total payable" value={formatPrice(total)} />
          </div>
          <p className="mt-6 text-xs text-primary-foreground/60">
            Indicative only. Speak with Sarah for personalised lending introductions.
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  children,
}: {
  label: string;
  value: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium">{label}</span>
        <span className="font-display text-lg text-gold">{value}</span>
      </div>
      <div className="mt-2">{children}</div>
    </div>
  );
}
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-t border-primary-foreground/10 pt-3">
      <span className="text-primary-foreground/70">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
