import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/data";
import { getBrand } from "@/lib/data";
import { useCart, useWishlist, useHydrated } from "@/lib/store";
import { ProductImage } from "./product-image";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const brand = getBrand(product.brandId);
  const add = useCart((s) => s.add);
  const toggle = useWishlist((s) => s.toggle);
  const ids = useWishlist((s) => s.ids);
  const hydrated = useHydrated();
  const wished = hydrated && ids.includes(product.id);

  return (
    <div className="group relative">
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-secondary">
          <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
            <ProductImage product={product} />
          </div>
          <div className="absolute left-3 top-3 flex flex-col gap-1">
            {product.isNew && (
              <span className="rounded-full bg-background/90 backdrop-blur px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest text-foreground">
                New
              </span>
            )}
            {product.isBestseller && (
              <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest text-primary-foreground">
                Bestseller
              </span>
            )}
          </div>
          <button
            type="button"
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            onClick={(e) => {
              e.preventDefault();
              toggle(product.id);
              toast(wished ? "Removed from wishlist" : "Added to wishlist");
            }}
            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-background/90 backdrop-blur transition hover:bg-background"
          >
            <Heart className={cn("h-4 w-4", wished && "fill-primary text-primary")} />
          </button>
          <button
            type="button"
            aria-label="Quick add to cart"
            onClick={(e) => {
              e.preventDefault();
              add(product.id);
              toast.success(`${product.name} added to cart`);
            }}
            className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 rounded-full bg-foreground/90 py-2.5 text-xs font-medium tracking-wide text-background opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Quick add
          </button>
        </div>
        <div className="mt-4 space-y-1">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-muted-foreground">
            <span>{brand.name}</span>
            <span className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-current" />
              {product.rating.toFixed(1)}
            </span>
          </div>
          <h3 className="font-display text-base leading-snug text-foreground">{product.name}</h3>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{product.category}</span>
            <span className="font-medium text-foreground">${product.price.toFixed(2)}</span>
          </div>
        </div>
      </Link>
    </div>
  );
}
