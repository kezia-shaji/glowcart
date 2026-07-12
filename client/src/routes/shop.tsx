import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { SlidersHorizontal, X } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { ProductCard } from "@/components/product-card";
import {
  brands,
  categoryList,
  concernList,
  products,
  skinTypeList,
  type Category,
  type Concern,
  type SkinType,
} from "@/lib/data";

const searchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  brand: z.string().optional(),
  sort: z.enum(["newest", "price-asc", "price-desc", "rating", "popular"]).optional(),
});

export const Route = createFileRoute("/shop")({
  validateSearch: (s) => searchSchema.parse(s),
  component: Shop,
});

function Shop() {
  const search = Route.useSearch();
  const [q, setQ] = useState(search.q ?? "");
  const [selectedBrands, setSelectedBrands] = useState<string[]>(search.brand ? [search.brand] : []);
  const [selectedCats, setSelectedCats] = useState<Category[]>(search.category ? [search.category as Category] : []);
  const [selectedSkin, setSelectedSkin] = useState<SkinType[]>([]);
  const [selectedConcerns, setSelectedConcerns] = useState<Concern[]>([]);
  const [priceMax, setPriceMax] = useState(150);
  const [sort, setSort] = useState<string>(search.sort ?? "popular");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (q && !`${p.name} ${p.category}`.toLowerCase().includes(q.toLowerCase())) return false;
      if (selectedBrands.length && !selectedBrands.includes(p.brandId)) return false;
      if (selectedCats.length && !selectedCats.includes(p.category)) return false;
      if (selectedSkin.length && !p.skinTypes.some((s) => selectedSkin.includes(s))) return false;
      if (selectedConcerns.length && !p.concerns.some((c) => selectedConcerns.includes(c))) return false;
      if (p.price > priceMax) return false;
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    else if (sort === "popular") list = [...list].sort((a, b) => b.reviews - a.reviews);
    else if (sort === "newest") list = [...list].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    return list;
  }, [q, selectedBrands, selectedCats, selectedSkin, selectedConcerns, priceMax, sort]);

  const clearAll = () => {
    setSelectedBrands([]);
    setSelectedCats([]);
    setSelectedSkin([]);
    setSelectedConcerns([]);
    setPriceMax(150);
    setQ("");
  };

  const toggle = <T,>(arr: T[], set: (v: T[]) => void, v: T) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  return (
    <SiteLayout>
      <section className="container-page pt-10 pb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">The shop</p>
        <h1 className="mt-3 font-display text-4xl md:text-5xl">All products</h1>
        <p className="mt-3 max-w-lg text-sm text-muted-foreground">
          {filtered.length} thoughtfully-selected products, ready for your ritual.
        </p>
      </section>

      <section className="container-page grid gap-8 lg:grid-cols-[260px_1fr] pb-24">
        {/* Filter panel */}
        <aside
          className={`${showFilters ? "fixed inset-0 z-50 bg-background overflow-y-auto p-6" : "hidden"} lg:static lg:block lg:p-0 lg:z-auto`}
        >
          <div className="flex items-center justify-between lg:hidden mb-6">
            <p className="font-display text-xl">Filters</p>
            <button onClick={() => setShowFilters(false)}><X className="h-5 w-5" /></button>
          </div>
          <FilterGroup title="Search">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products…"
              className="w-full rounded-full border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50"
            />
          </FilterGroup>
          <FilterGroup title="Brand">
            {brands.map((b) => (
              <Check key={b.id} checked={selectedBrands.includes(b.id)} onChange={() => toggle(selectedBrands, setSelectedBrands, b.id)}>
                {b.name}
              </Check>
            ))}
          </FilterGroup>
          <FilterGroup title="Category">
            {categoryList.map((c) => (
              <Check key={c} checked={selectedCats.includes(c)} onChange={() => toggle(selectedCats, setSelectedCats, c)}>
                {c}
              </Check>
            ))}
          </FilterGroup>
          <FilterGroup title="Skin type">
            {skinTypeList.map((s) => (
              <Check key={s} checked={selectedSkin.includes(s)} onChange={() => toggle(selectedSkin, setSelectedSkin, s)}>
                {s}
              </Check>
            ))}
          </FilterGroup>
          <FilterGroup title="Concern">
            {concernList.map((c) => (
              <Check key={c} checked={selectedConcerns.includes(c)} onChange={() => toggle(selectedConcerns, setSelectedConcerns, c)}>
                {c}
              </Check>
            ))}
          </FilterGroup>
          <FilterGroup title={`Price · up to $${priceMax}`}>
            <input
              type="range"
              min={20}
              max={150}
              step={5}
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </FilterGroup>
          <button onClick={clearAll} className="mt-4 text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground">
            Clear all
          </button>
        </aside>

        <div>
          <div className="mb-6 flex items-center justify-between gap-3">
            <button
              onClick={() => setShowFilters(true)}
              className="lg:hidden inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm"
            >
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </button>
            <div className="ml-auto">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-full border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50"
              >
                <option value="popular">Sort: Popularity</option>
                <option value="newest">Sort: Newest</option>
                <option value="rating">Sort: Highest rated</option>
                <option value="price-asc">Sort: Price ↑</option>
                <option value="price-desc">Sort: Price ↓</option>
              </select>
            </div>
          </div>
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border py-24 text-center">
              <p className="font-display text-2xl">No products match those filters.</p>
              <button onClick={clearAll} className="mt-4 text-sm underline">Reset filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 border-b border-border/60 pb-6 last:border-0">
      <p className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">{title}</p>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Check({ checked, onChange, children }: { checked: boolean; onChange: () => void; children: React.ReactNode }) {
  return (
    <label className="flex items-center gap-2.5 text-sm cursor-pointer group">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="grid h-4 w-4 place-items-center rounded border border-border peer-checked:bg-primary peer-checked:border-primary transition">
        {checked && <span className="h-2 w-2 rounded-sm bg-primary-foreground" />}
      </span>
      <span className="text-foreground/80 group-hover:text-foreground">{children}</span>
    </label>
  );
}
