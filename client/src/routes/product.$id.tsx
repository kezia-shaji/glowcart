import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Heart, Minus, Plus, Star, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site-layout";
import { ProductImage } from "@/components/product-image";
import { ProductCard } from "@/components/product-card";
import { getBrand, getProduct, relatedProducts } from "@/lib/data";
import { useCart, useHydrated, useWishlist } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="container-page py-24 text-center">
        <h1 className="font-display text-3xl">Product not found</h1>
        <Link to="/shop" className="mt-4 inline-block text-sm underline">Back to shop</Link>
      </div>
    </SiteLayout>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: NonNullable<ReturnType<typeof getProduct>> };
  const brand = getBrand(product.brandId);
  const add = useCart((s) => s.add);
  const toggle = useWishlist((s) => s.toggle);
  const ids = useWishlist((s) => s.ids);
  const hydrated = useHydrated();
  const wished = hydrated && ids.includes(product.id);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"ingredients" | "benefits" | "how">("ingredients");
  const related = relatedProducts(product);

  return (
    <SiteLayout>
      <div className="container-page pt-10">
        <nav className="text-xs text-muted-foreground">
          <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      <section className="container-page grid gap-12 lg:grid-cols-2 py-10 md:py-16">
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-3xl">
            <ProductImage product={product} size="lg" />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-2xl">
                <ProductImage product={{ ...product, hue: product.hue + i * 8 }} size="sm" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-olive-soft">{brand.name} · {brand.origin}</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl leading-tight">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-current text-primary" />
              {product.rating.toFixed(1)}
            </span>
            <span className="text-muted-foreground">({product.reviews} reviews)</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">{product.category}</span>
          </div>

          <p className="mt-6 text-base text-muted-foreground leading-relaxed">{product.description}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {product.skinTypes.map((s) => (
              <span key={s} className="rounded-full bg-accent/50 px-3 py-1 text-xs text-accent-foreground">
                For {s.toLowerCase()} skin
              </span>
            ))}
          </div>

          <div className="mt-8 flex items-baseline gap-4">
            <span className="font-display text-3xl">${product.price.toFixed(2)}</span>
            <span className={cn("text-xs uppercase tracking-widest", product.stock > 0 ? "text-primary" : "text-destructive")}>
              {product.stock > 0 ? `In stock · ${product.stock} left` : "Out of stock"}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-border">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="grid h-11 w-11 place-items-center hover:bg-secondary rounded-l-full" aria-label="Decrease">
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-8 text-center text-sm">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="grid h-11 w-11 place-items-center hover:bg-secondary rounded-r-full" aria-label="Increase">
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <button
              onClick={() => {
                add(product.id, qty);
                toast.success(`Added ${qty} × ${product.name}`);
              }}
              className="flex-1 sm:flex-none rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition min-w-[200px]"
            >
              Add to cart · ${(product.price * qty).toFixed(2)}
            </button>
            <button
              onClick={() => { toggle(product.id); toast(wished ? "Removed from wishlist" : "Saved to wishlist"); }}
              aria-label="Wishlist"
              className="grid h-11 w-11 place-items-center rounded-full border border-border hover:bg-secondary"
            >
              <Heart className={cn("h-4 w-4", wished && "fill-primary text-primary")} />
            </button>
          </div>

          <div className="mt-10 border-t border-border pt-6">
            <div className="flex gap-6 text-xs uppercase tracking-widest">
              {(["ingredients", "benefits", "how"] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)} className={cn("pb-2 border-b-2", tab === t ? "border-primary text-foreground" : "border-transparent text-muted-foreground")}>
                  {t === "how" ? "How to use" : t}
                </button>
              ))}
            </div>
            <div className="mt-5 text-sm text-muted-foreground leading-relaxed">
              {tab === "ingredients" && (
                <ul className="grid grid-cols-2 gap-y-2">
                  {product.ingredients.map((i) => <li key={i} className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-primary" />{i}</li>)}
                </ul>
              )}
              {tab === "benefits" && (
                <ul className="space-y-2">
                  {product.benefits.map((b) => <li key={b} className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-primary" />{b}</li>)}
                </ul>
              )}
              {tab === "how" && (
                <p>Apply to clean skin morning and evening. Follow with your favorite {product.category === "Serum" ? "moisturizer" : "next step"} and, in the daytime, always finish with SPF.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-page pb-24">
          <h2 className="font-display text-2xl md:text-3xl mb-8">You may also love</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </SiteLayout>
  );
}
