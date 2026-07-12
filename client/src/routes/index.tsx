import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, Sparkles, Truck, HeartHandshake } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { brands, products, categoryList, testimonials } from "@/lib/data";

export const Route = createFileRoute("/")({
  component: Home,
});

const benefits = [
  { icon: Leaf, title: "Natural Ingredients", desc: "Cold-pressed botanicals and clean actives." },
  { icon: Sparkles, title: "Dermatologist Inspired", desc: "Formulated with clinical care in mind." },
  { icon: HeartHandshake, title: "Cruelty Free", desc: "Every brand certified, always." },
  { icon: Truck, title: "Fast Delivery", desc: "Carbon-neutral shipping in 2–4 days." },
];

function Home() {
  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 8);
  const featured = products.slice(0, 4);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at 20% 20%, oklch(0.9 0.045 130 / 0.7), transparent 60%), radial-gradient(ellipse at 80% 40%, oklch(0.9 0.03 80 / 0.6), transparent 55%), linear-gradient(180deg, oklch(0.97 0.012 90), oklch(0.98 0.008 90))",
          }}
        />
        <div className="container-page grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
          <div className="fade-up max-w-xl">
            <p className="text-xs uppercase tracking-[0.35em] text-olive-soft">A quieter skincare</p>
            <h1 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl lg:text-7xl">
              Rituals worth
              <br />
              <span className="italic text-primary">returning to.</span>
            </h1>
            <p className="mt-6 max-w-md text-base text-muted-foreground leading-relaxed">
              Nine considered brands. One quiet destination. Discover the skincare your skin has been waiting for — matched by our ritual quiz.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/quiz"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition"
              >
                Take the skin quiz
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-6 py-3.5 text-sm font-medium hover:bg-background transition"
              >
                Explore the shop
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 text-xs text-muted-foreground">
              <span>⋆ 12,000+ reviews</span>
              <span>⋆ Trusted by editors</span>
              <span>⋆ Free returns</span>
            </div>
          </div>

          <div className="relative fade-up">
            <div className="grid grid-cols-2 gap-4">
              {featured.slice(0, 2).map((p, i) => (
                <Link
                  key={p.id}
                  to="/product/$id"
                  params={{ id: p.id }}
                  className={`aspect-[3/4] overflow-hidden rounded-3xl block ${i === 1 ? "mt-10" : ""}`}
                >
                  <ProductImage product={p} size="lg" />
                </Link>
              ))}
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-2xl bg-background/90 backdrop-blur border border-border/70 px-5 py-4 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.3)] hidden md:block">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Editor's pick</p>
              <p className="mt-1 font-display text-lg">{featured[0].name}</p>
              <p className="text-xs text-muted-foreground">from {brands.find(b => b.id === featured[0].brandId)?.name}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-16 md:py-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Shop by category</p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl">Everything you need. Nothing you don't.</h2>
          </div>
          <Link to="/shop" className="hidden md:inline-flex text-sm text-foreground/70 hover:text-foreground items-center gap-1">
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categoryList.map((c, i) => (
            <Link
              key={c}
              to="/shop"
              search={{ category: c } as never}
              className="group relative aspect-square overflow-hidden rounded-2xl"
              style={{
                background: `linear-gradient(140deg, oklch(0.93 0.02 ${70 + i * 15}), oklch(0.85 0.04 ${80 + i * 15}))`,
              }}
            >
              <div className="absolute inset-0 flex items-end p-4">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-charcoal/60">Category</p>
                  <p className="font-display text-lg text-charcoal">{c}</p>
                </div>
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-primary/5" />
            </Link>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="container-page py-16 md:py-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Best sellers</p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl">Loved daily.</h2>
          </div>
          <Link to="/shop" className="text-sm text-foreground/70 hover:text-foreground items-center gap-1 hidden md:inline-flex">
            Shop all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {bestsellers.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Brands */}
      <section className="bg-secondary/40 py-20 mt-10">
        <div className="container-page">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground text-center">Featured brands</p>
          <h2 className="mt-2 font-display text-3xl md:text-4xl text-center">Curated with intention.</h2>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {brands.slice(0, 5).map((b) => (
              <Link
                key={b.id}
                to="/shop"
                search={{ brand: b.id } as never}
                className="group rounded-2xl border border-border/60 bg-background p-6 hover-lift"
              >
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{b.origin}</p>
                <p className="mt-2 font-display text-xl">{b.name}</p>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{b.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="container-page py-20 md:py-28">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.title} className="text-center px-2">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent/40">
                <b.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 font-display text-lg">{b.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-primary text-primary-foreground py-20 md:py-28">
        <div className="container-page">
          <p className="text-xs uppercase tracking-[0.3em] opacity-70 text-center">Testimonials</p>
          <h2 className="mt-2 font-display text-3xl md:text-4xl text-center">Kind words from real skin.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote key={t.name} className="rounded-3xl bg-primary-foreground/5 border border-primary-foreground/10 p-8 backdrop-blur">
                <p className="font-display text-lg leading-snug">"{t.quote}"</p>
                <footer className="mt-6 text-xs uppercase tracking-widest opacity-70">
                  {t.name} · {t.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter callout */}
      <section className="container-page py-24">
        <div className="rounded-3xl bg-secondary/60 border border-border/60 px-6 md:px-16 py-16 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Join the ritual</p>
          <h2 className="mt-3 font-display text-3xl md:text-5xl max-w-xl mx-auto leading-tight">
            Quiet notes. Considered launches. Never noise.
          </h2>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 mx-auto flex max-w-md gap-2"
          >
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 rounded-full border border-border bg-background px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50"
            />
            <button className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}

