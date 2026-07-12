import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ChevronRight } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { getProduct } from "@/lib/data";
import { useCart, useHydrated, useOrders } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/checkout")({
  component: Checkout,
});

type Step = 1 | 2 | 3;

function Checkout() {
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const clearCart = useCart((s) => s.clear);
  const addOrder = useOrders((s) => s.add);
  const [step, setStep] = useState<Step>(1);
  const [shipping, setShipping] = useState({ name: "", address: "", city: "", zip: "", country: "United States" });
  const [orderId, setOrderId] = useState<string | null>(null);

  if (!hydrated) return <SiteLayout><div className="container-page py-32" /></SiteLayout>;

  const enriched = items
    .map((i) => ({ ...i, product: getProduct(i.productId) }))
    .filter((i): i is typeof i & { product: NonNullable<typeof i.product> } => Boolean(i.product));
  const subtotal = enriched.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const shippingCost = subtotal > 60 ? 0 : 6;
  const total = subtotal + shippingCost;

  const placeOrder = () => {
    const id = `MV-${Date.now().toString().slice(-6)}`;
    addOrder({
      id,
      createdAt: new Date().toISOString(),
      total,
      items: enriched.map((i) => ({ productId: i.productId, quantity: i.quantity, name: i.product.name, price: i.product.price })),
      shipping,
    });
    setOrderId(id);
    clearCart();
    setStep(3);
  };

  if (enriched.length === 0 && step !== 3) {
    return (
      <SiteLayout>
        <div className="container-page py-32 text-center">
          <h1 className="font-display text-3xl">Your bag is empty.</h1>
          <Link to="/shop" className="mt-4 inline-block underline text-sm">Continue shopping</Link>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="container-page pt-10 pb-24">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Checkout</p>
        <h1 className="mt-2 font-display text-4xl">Complete your order.</h1>

        <div className="mt-8 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
          {(["Shipping", "Review", "Confirmation"] as const).map((label, i) => {
            const n = (i + 1) as Step;
            const active = step >= n;
            return (
              <div key={label} className="flex items-center gap-2">
                <span className={cn("grid h-6 w-6 place-items-center rounded-full text-[10px]", active ? "bg-primary text-primary-foreground" : "bg-secondary")}>{n}</span>
                <span className={cn(active && "text-foreground")}>{label}</span>
                {i < 2 && <ChevronRight className="h-3 w-3" />}
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            {step === 1 && (
              <div className="fade-up space-y-4">
                <h2 className="font-display text-2xl">Shipping information</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Full name" value={shipping.name} onChange={(v) => setShipping({ ...shipping, name: v })} />
                  <Field label="Country" value={shipping.country} onChange={(v) => setShipping({ ...shipping, country: v })} />
                  <Field label="Address" value={shipping.address} onChange={(v) => setShipping({ ...shipping, address: v })} className="sm:col-span-2" />
                  <Field label="City" value={shipping.city} onChange={(v) => setShipping({ ...shipping, city: v })} />
                  <Field label="Postal code" value={shipping.zip} onChange={(v) => setShipping({ ...shipping, zip: v })} />
                </div>
                <button
                  onClick={() => setStep(2)}
                  disabled={!shipping.name || !shipping.address || !shipping.city || !shipping.zip}
                  className="mt-4 rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
                >
                  Continue to review
                </button>
              </div>
            )}
            {step === 2 && (
              <div className="fade-up space-y-6">
                <h2 className="font-display text-2xl">Review your order</h2>
                <div className="rounded-2xl border border-border/60 p-5">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Shipping to</p>
                  <p className="mt-2 text-sm">{shipping.name}</p>
                  <p className="text-sm text-muted-foreground">{shipping.address}, {shipping.city} {shipping.zip}, {shipping.country}</p>
                  <button onClick={() => setStep(1)} className="mt-3 text-xs underline">Edit</button>
                </div>
                <div className="rounded-2xl border border-border/60 divide-y divide-border/60">
                  {enriched.map((i) => (
                    <div key={i.productId} className="flex items-center justify-between p-4 text-sm">
                      <span>{i.product.name} <span className="text-muted-foreground">× {i.quantity}</span></span>
                      <span>${(i.product.price * i.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <button onClick={placeOrder} className="rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground hover:bg-primary/90">
                  Place order · ${total.toFixed(2)}
                </button>
              </div>
            )}
            {step === 3 && (
              <div className="fade-up text-center py-10">
                <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-primary text-primary-foreground animate-in fade-in zoom-in duration-500">
                  <Check className="h-8 w-8" />
                </div>
                <h2 className="mt-6 font-display text-3xl">Thank you.</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Your order <b className="text-foreground">{orderId}</b> is confirmed. A receipt will arrive by email.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link to="/shop" className="rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground hover:bg-primary/90">Continue shopping</Link>
                  <Link to="/profile" className="rounded-full border border-border px-6 py-3 text-sm hover:bg-secondary">View orders</Link>
                </div>
              </div>
            )}
          </div>

          {step !== 3 && (
            <aside className="lg:sticky lg:top-24 h-fit rounded-3xl border border-border/60 bg-secondary/30 p-6">
              <h2 className="font-display text-xl">Summary</h2>
              <dl className="mt-5 space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>${subtotal.toFixed(2)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>{shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}</dd></div>
                <div className="flex justify-between border-t border-border pt-3 font-medium"><dt>Total</dt><dd className="font-display text-lg">${total.toFixed(2)}</dd></div>
              </dl>
            </aside>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, value, onChange, className }: { label: string; value: string; onChange: (v: string) => void; className?: string }) {
  return (
    <label className={cn("block text-xs", className)}>
      <span className="uppercase tracking-widest text-muted-foreground">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/50"
      />
    </label>
  );
}
