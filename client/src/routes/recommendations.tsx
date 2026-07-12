import { createFileRoute, Link } from "@tanstack/react-router";
import { RotateCcw, ShoppingBag, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site-layout";
import { ProductImage } from "@/components/product-image";
import { getBrand, products, type Product } from "@/lib/data";
import { useCart, useHydrated, useQuiz } from "@/lib/store";

export const Route = createFileRoute("/recommendations")({
  component: Recommendations,
});

function score(p: Product, quiz: NonNullable<ReturnType<typeof useQuiz.getState>["result"]>) {
  let s = 40;
  if (p.skinTypes.includes(quiz.skinType)) s += 25;
  if (quiz.concerns.some((c) => p.concerns.includes(c))) s += 15;
  const matches = quiz.concerns.filter((c) => p.concerns.includes(c)).length;
  s += matches * 5;
  if (quiz.sensitivity === "High" && p.ingredients.some((i) => ["Retinal", "Salicylic Acid"].includes(i))) s -= 15;
  if (quiz.budget === "Low" && p.price > 40) s -= 10;
  if (quiz.budget === "Premium" && p.price < 40) s -= 5;
  s += (p.rating - 4) * 8;
  return Math.max(35, Math.min(99, Math.round(s)));
}

function Recommendations() {
  const hydrated = useHydrated();
  const quiz = useQuiz((s) => s.result);
  const add = useCart((s) => s.add);

  if (!hydrated) {
    return <SiteLayout><div className="container-page py-32" /></SiteLayout>;
  }

  if (!quiz) {
    return (
      <SiteLayout>
        <div className="container-page py-32 text-center max-w-lg mx-auto">
          <Sparkles className="mx-auto h-8 w-8 text-primary" />
          <h1 className="mt-4 font-display text-4xl">Your recommendations await.</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Take a short skin ritual quiz and we'll match you with products your skin will love.
          </p>
          <Link to="/quiz" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Take the quiz
          </Link>
        </div>
      </SiteLayout>
    );
  }

  const ranked = products
    .map((p) => ({ p, s: score(p, quiz) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, 8);

  return (
    <SiteLayout>
      <section
        className="py-16 md:py-20"
        style={{ background: "radial-gradient(ellipse at 50% 0%, oklch(0.9 0.04 130 / 0.5), transparent 60%)" }}
      >
        <div className="container-page flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-olive-soft">Personalized for you</p>
            <h1 className="mt-3 font-display text-4xl md:text-5xl">Your ritual, considered.</h1>
            <p className="mt-3 max-w-lg text-sm text-muted-foreground">
              Based on your <b className="text-foreground">{quiz.skinType.toLowerCase()}</b> skin, focus on{" "}
              <b className="text-foreground">{quiz.concerns.join(", ").toLowerCase()}</b>, {quiz.sensitivity.toLowerCase()} sensitivity, and {quiz.budget.toLowerCase()} budget.
            </p>
          </div>
          <Link to="/quiz" className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-5 py-2.5 text-sm hover:bg-background">
            <RotateCcw className="h-3.5 w-3.5" /> Retake quiz
          </Link>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="grid gap-6 md:grid-cols-2">
          {ranked.map(({ p, s }) => {
            const brand = getBrand(p.brandId);
            const reason = buildReason(p, quiz);
            return (
              <div key={p.id} className="group flex gap-5 rounded-3xl border border-border/60 bg-card p-4 hover-lift">
                <Link to="/product/$id" params={{ id: p.id }} className="shrink-0 w-32 h-40 overflow-hidden rounded-2xl">
                  <ProductImage product={p} />
                </Link>
                <div className="min-w-0 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{brand.name}</p>
                      <Link to="/product/$id" params={{ id: p.id }} className="font-display text-lg leading-snug truncate block">{p.name}</Link>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                        {s}% match
                      </div>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground line-clamp-2">{reason}</p>
                  <div className="mt-auto pt-3 flex items-center justify-between">
                    <span className="text-sm font-medium">${p.price.toFixed(2)}</span>
                    <button
                      onClick={() => { add(p.id); toast.success("Added to cart"); }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-foreground text-background px-3.5 py-1.5 text-xs hover:opacity-90"
                    >
                      <ShoppingBag className="h-3 w-3" /> Add
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}

function buildReason(p: Product, quiz: NonNullable<ReturnType<typeof useQuiz.getState>["result"]>) {
  const bits: string[] = [];
  if (p.skinTypes.includes(quiz.skinType)) bits.push(`suits ${quiz.skinType.toLowerCase()} skin`);
  const matched = quiz.concerns.filter((c) => p.concerns.includes(c));
  if (matched.length) bits.push(`targets ${matched.join(" & ").toLowerCase()}`);
  if (quiz.sensitivity === "High") bits.push("gentle formulation");
  return `Recommended because it ${bits.join(", ") || "is a well-loved staple"}.`;
}
