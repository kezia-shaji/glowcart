import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { ProductImage } from "@/components/product-image";
import { getBrand, getProduct } from "@/lib/data";
import { useCart, useHydrated } from "@/lib/store";

export const Route = createFileRoute("/cart")({
  component: Cart,
});

function Cart() {
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);

  if (!hydrated) return <SiteLayout><div className="container-page py-32" /></SiteLayout>;

  const enriched = items
    .map((i) => ({ ...i, product: getProduct(i.productId) }))
    .filter((i): i is typeof i & { product: NonNullable<typeof i.product> } => Boolean(i.product));

  const subtotal = enriched.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const shipping = subtotal > 60 ? 0 : 6;
  const total = subtotal + shipping;

  return (
    <SiteLayout>
      <section className="container-page pt-10 pb-16">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Cart</p>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">Your bag.</h1>

        {enriched.length === 0 ? (
          <div className="mt-16 rounded-3xl border border-dashed border-border py-24 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent/50">
              <ShoppingBag className="h-5 w-5 text-primary" />
            </div>
            <p className="mt-4 font-display text-2xl">Your bag is empty.</p>
            <Link to="/shop" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground hover:bg-primary/90">
              Start shopping
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
            <div className="space-y-3">
              {enriched.map((i) => {
                const brand = getBrand(i.product.brandId);
                return (
                  <div key={i.productId} className="flex gap-4 rounded-2xl border border-border/60 bg-card p-3">
                    <Link to="/product/$id" params={{ id: i.productId }} className="shrink-0 h-24 w-24 overflow-hidden rounded-xl">
                      <ProductImage product={i.product} />
                    </Link>
                    <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{brand.name}</p>
                        <Link to="/product/$id" params={{ id: i.productId }} className="font-display text-base truncate block">{i.product.name}</Link>
                        <p className="text-sm text-muted-foreground">${i.product.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center rounded-full border border-border">
                          <button onClick={() => setQty(i.productId, i.quantity - 1)} className="grid h-9 w-9 place-items-center hover:bg-secondary rounded-l-full" aria-label="Decrease"><Minus className="h-3 w-3" /></button>
                          <span className="min-w-6 text-center text-sm">{i.quantity}</span>
                          <button onClick={() => setQty(i.productId, i.quantity + 1)} className="grid h-9 w-9 place-items-center hover:bg-secondary rounded-r-full" aria-label="Increase"><Plus className="h-3 w-3" /></button>
                        </div>
                        <button onClick={() => remove(i.productId)} className="grid h-9 w-9 place-items-center rounded-full border border-border hover:bg-secondary" aria-label="Remove"><Trash2 className="h-3.5 w-3.5" /></button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <aside className="lg:sticky lg:top-24 h-fit rounded-3xl border border-border/60 bg-secondary/30 p-6">
              <h2 className="font-display text-xl">Order summary</h2>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>${subtotal.toFixed(2)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</dd></div>
                <div className="flex justify-between border-t border-border pt-3 font-medium"><dt>Total</dt><dd className="font-display text-lg">${total.toFixed(2)}</dd></div>
              </dl>
              <Link to="/checkout" className="mt-6 block rounded-full bg-primary px-6 py-3 text-center text-sm font-medium text-primary-foreground hover:bg-primary/90">
                Proceed to checkout
              </Link>
              <p className="mt-3 text-xs text-muted-foreground text-center">Free shipping over $60 · 30-day returns</p>
            </aside>
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
