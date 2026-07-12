import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Trash2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site-layout";
import { ProductImage } from "@/components/product-image";
import { getBrand, getProduct } from "@/lib/data";
import { useCart, useHydrated, useWishlist } from "@/lib/store";

export const Route = createFileRoute("/wishlist")({
  component: Wishlist,
});

function Wishlist() {
  const hydrated = useHydrated();
  const ids = useWishlist((s) => s.ids);
  const remove = useWishlist((s) => s.remove);
  const add = useCart((s) => s.add);

  if (!hydrated) return <SiteLayout><div className="container-page py-32" /></SiteLayout>;

  const items = ids.map((id) => getProduct(id)).filter(Boolean);

  return (
    <SiteLayout>
      <section className="container-page pt-10 pb-16">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Wishlist</p>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">Saved for later.</h1>

        {items.length === 0 ? (
          <div className="mt-16 rounded-3xl border border-dashed border-border py-24 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent/50">
              <Heart className="h-5 w-5 text-primary" />
            </div>
            <p className="mt-4 font-display text-2xl">Nothing saved yet.</p>
            <p className="mt-2 text-sm text-muted-foreground">Discover products worth returning to.</p>
            <Link to="/shop" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground hover:bg-primary/90">
              Browse the shop
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-4">
            {items.map((p) => {
              if (!p) return null;
              const brand = getBrand(p.brandId);
              return (
                <div key={p.id} className="flex gap-4 rounded-2xl border border-border/60 bg-card p-3">
                  <Link to="/product/$id" params={{ id: p.id }} className="shrink-0 h-24 w-24 overflow-hidden rounded-xl">
                    <ProductImage product={p} />
                  </Link>
                  <div className="flex-1 min-w-0 flex items-center gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{brand.name}</p>
                      <Link to="/product/$id" params={{ id: p.id }} className="font-display text-base truncate block">{p.name}</Link>
                      <p className="text-sm text-muted-foreground">${p.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => { add(p.id); remove(p.id); toast.success("Moved to cart"); }}
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs text-primary-foreground hover:bg-primary/90"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" /> Move to cart
                      </button>
                      <button
                        onClick={() => { remove(p.id); toast("Removed"); }}
                        className="grid h-9 w-9 place-items-center rounded-full border border-border hover:bg-secondary"
                        aria-label="Remove"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
