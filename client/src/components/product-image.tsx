import type { Product } from "@/lib/data";
import { getBrand } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Renders a soft gradient "bottle" visual per product. Uses semantic tokens
 * mixed with the product hue for gentle color variety without harsh colors.
 */
export function ProductImage({
  product,
  className,
  size = "md",
}: {
  product: Product;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const brand = getBrand(product.brandId);
  const h = product.hue;
  const bg = `linear-gradient(140deg, oklch(0.93 0.02 ${h}) 0%, oklch(0.88 0.035 ${h + 20}) 100%)`;
  const bottle = `linear-gradient(160deg, oklch(0.98 0.01 ${h}) 0%, oklch(0.86 0.03 ${h + 10}) 100%)`;

  return (
    <div
      aria-hidden
      className={cn("relative w-full h-full overflow-hidden", className)}
      style={{ background: bg }}
    >
      {/* Soft blob */}
      <div
        className="absolute -top-16 -right-16 h-56 w-56 rounded-full opacity-60 blur-2xl"
        style={{ background: `oklch(0.9 0.05 ${h + 40})` }}
      />
      {/* Bottle */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="relative rounded-[36%_36%_28%_28%/40%_40%_20%_20%] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.25)]"
          style={{
            background: bottle,
            width: size === "lg" ? "42%" : size === "sm" ? "48%" : "44%",
            height: size === "lg" ? "62%" : size === "sm" ? "62%" : "60%",
          }}
        >
          <div
            className="absolute top-[6%] left-1/2 -translate-x-1/2 rounded-full"
            style={{
              width: "38%",
              height: "6%",
              background: `oklch(0.7 0.03 ${h})`,
            }}
          />
          <div className="absolute inset-x-4 top-[35%] flex flex-col items-center text-center px-2">
            <span
              className="text-[9px] tracking-[0.25em] uppercase font-medium"
              style={{ color: `oklch(0.35 0.03 ${h})` }}
            >
              {brand.name}
            </span>
            <span
              className="mt-1 font-display text-[11px] leading-tight"
              style={{ color: `oklch(0.28 0.03 ${h})` }}
            >
              {product.name}
            </span>
            <span
              className="mt-2 text-[8px] tracking-widest uppercase opacity-70"
              style={{ color: `oklch(0.4 0.03 ${h})` }}
            >
              {product.category}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
