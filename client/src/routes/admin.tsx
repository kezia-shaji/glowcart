import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Pencil, Trash2, LayoutDashboard, Package, Building2, Layers, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site-layout";
import { brands, products as seedProducts, categoryList, type Product } from "@/lib/data";
import { useAuth, useHydrated, useOrders } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  component: Admin,
});

type Tab = "dashboard" | "products" | "brands" | "categories" | "orders";

function Admin() {
  const hydrated = useHydrated();
  const user = useAuth((s) => s.user);
  const orders = useOrders((s) => s.orders);
  const [tab, setTab] = useState<Tab>("dashboard");
  const [products, setProducts] = useState<Product[]>(seedProducts);
  const [editing, setEditing] = useState<Product | null>(null);

  if (!hydrated) return <SiteLayout><div className="container-page py-32" /></SiteLayout>;

  if (!user?.isAdmin) {
    return (
      <SiteLayout>
        <div className="container-page py-32 text-center max-w-md mx-auto">
          <h1 className="font-display text-3xl">Admin access required</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in with an email starting with <code className="text-foreground">admin</code> to view this dashboard.
          </p>
          <Link to="/login" className="mt-4 inline-block underline">Sign in</Link>
        </div>
      </SiteLayout>
    );
  }

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);

  return (
    <SiteLayout>
      <section className="container-page pt-10 pb-16 grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Admin</p>
          <h1 className="mt-1 font-display text-2xl">Dashboard</h1>
          <nav className="mt-6 flex lg:flex-col gap-1 overflow-x-auto text-sm">
            {[
              { id: "dashboard", label: "Overview", icon: LayoutDashboard },
              { id: "products", label: "Products", icon: Package },
              { id: "brands", label: "Brands", icon: Building2 },
              { id: "categories", label: "Categories", icon: Layers },
              { id: "orders", label: "Orders", icon: ShoppingCart },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id as Tab)}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg whitespace-nowrap transition text-left",
                  tab === t.id ? "bg-primary text-primary-foreground" : "hover:bg-secondary text-foreground/80",
                )}
              >
                <t.icon className="h-4 w-4" /> {t.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="min-w-0">
          {tab === "dashboard" && (
            <div>
              <h2 className="font-display text-3xl">Overview</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Stat label="Products" value={products.length} />
                <Stat label="Brands" value={brands.length} />
                <Stat label="Orders" value={orders.length} />
                <Stat label="Revenue" value={`$${totalRevenue.toFixed(2)}`} />
              </div>
              <div className="mt-8 rounded-2xl border border-border/60 p-6">
                <h3 className="font-display text-xl">Recent orders</h3>
                {orders.length === 0 ? (
                  <p className="mt-3 text-sm text-muted-foreground">No orders yet.</p>
                ) : (
                  <div className="mt-4 divide-y divide-border/60">
                    {orders.slice(0, 5).map((o) => (
                      <div key={o.id} className="flex justify-between py-3 text-sm">
                        <span>{o.id} · {o.shipping.name}</span>
                        <span>${o.total.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === "products" && (
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-3xl">Products</h2>
                <button
                  onClick={() => setEditing({
                    id: `new-${Date.now()}`, brandId: brands[0].id, name: "New product", category: "Serum",
                    price: 40, rating: 4.5, reviews: 0, description: "", ingredients: [], benefits: [],
                    skinTypes: ["Normal"], concerns: ["Dullness"], stock: 20, hue: 100,
                  })}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90"
                >
                  <Plus className="h-4 w-4" /> New
                </button>
              </div>
              <div className="mt-6 rounded-2xl border border-border/60 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-secondary/50 text-xs uppercase tracking-widest text-muted-foreground">
                    <tr>
                      <th className="text-left px-4 py-3">Name</th>
                      <th className="text-left px-4 py-3 hidden md:table-cell">Brand</th>
                      <th className="text-left px-4 py-3 hidden md:table-cell">Category</th>
                      <th className="text-right px-4 py-3">Price</th>
                      <th className="px-4 py-3 w-24"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.slice(0, 30).map((p) => (
                      <tr key={p.id} className="border-t border-border/60">
                        <td className="px-4 py-3">{p.name}</td>
                        <td className="px-4 py-3 hidden md:table-cell text-muted-foreground">{brands.find(b => b.id === p.brandId)?.name}</td>
                        <td className="px-4 py-3 hidden md:table-cell text-muted-foreground">{p.category}</td>
                        <td className="px-4 py-3 text-right">${p.price.toFixed(2)}</td>
                        <td className="px-4 py-3">
                          <div className="flex justify-end gap-1">
                            <button onClick={() => setEditing(p)} className="grid h-8 w-8 place-items-center rounded-lg hover:bg-secondary" aria-label="Edit"><Pencil className="h-3.5 w-3.5" /></button>
                            <button
                              onClick={() => { setProducts(products.filter(x => x.id !== p.id)); toast("Deleted"); }}
                              className="grid h-8 w-8 place-items-center rounded-lg hover:bg-secondary text-destructive" aria-label="Delete"
                            ><Trash2 className="h-3.5 w-3.5" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="px-4 py-3 text-xs text-muted-foreground border-t border-border/60">Showing first 30 of {products.length}</p>
              </div>
            </div>
          )}

          {tab === "brands" && (
            <SimpleList
              title="Brands"
              items={brands.map((b) => ({ id: b.id, primary: b.name, secondary: `${b.origin} · ${b.tagline}` }))}
            />
          )}

          {tab === "categories" && (
            <SimpleList
              title="Categories"
              items={categoryList.map((c) => ({ id: c, primary: c, secondary: `${products.filter(p => p.category === c).length} products` }))}
            />
          )}

          {tab === "orders" && (
            <div>
              <h2 className="font-display text-3xl">Orders</h2>
              {orders.length === 0 ? (
                <p className="mt-6 text-sm text-muted-foreground">No orders yet. Try placing a demo order from checkout.</p>
              ) : (
                <div className="mt-6 space-y-3">
                  {orders.map((o) => (
                    <div key={o.id} className="rounded-2xl border border-border/60 p-5">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{o.id}</span>
                        <span>${o.total.toFixed(2)}</span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{o.shipping.name} · {o.shipping.city} · {new Date(o.createdAt).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {editing && (
        <div className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-sm grid place-items-center p-4" onClick={() => setEditing(null)}>
          <div className="w-full max-w-lg rounded-3xl bg-background p-6 border border-border" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-2xl">Edit product</h3>
            <div className="mt-4 space-y-3">
              <label className="block text-xs">
                <span className="uppercase tracking-widest text-muted-foreground">Name</span>
                <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm" />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs">
                  <span className="uppercase tracking-widest text-muted-foreground">Price</span>
                  <input type="number" value={editing.price} onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })} className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm" />
                </label>
                <label className="block text-xs">
                  <span className="uppercase tracking-widest text-muted-foreground">Stock</span>
                  <input type="number" value={editing.stock} onChange={(e) => setEditing({ ...editing, stock: Number(e.target.value) })} className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm" />
                </label>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => setEditing(null)} className="rounded-full border border-border px-4 py-2 text-sm">Cancel</button>
              <button
                onClick={() => {
                  setProducts((prev) => {
                    const exists = prev.some((p) => p.id === editing.id);
                    return exists ? prev.map((p) => (p.id === editing.id ? editing : p)) : [editing, ...prev];
                  });
                  toast.success("Saved");
                  setEditing(null);
                }}
                className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </SiteLayout>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-5">
      <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-2 font-display text-3xl">{value}</p>
    </div>
  );
}

function SimpleList({ title, items }: { title: string; items: { id: string; primary: string; secondary: string }[] }) {
  return (
    <div>
      <h2 className="font-display text-3xl">{title}</h2>
      <div className="mt-6 rounded-2xl border border-border/60 divide-y divide-border/60">
        {items.map((i) => (
          <div key={i.id} className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="font-medium">{i.primary}</p>
              <p className="text-xs text-muted-foreground">{i.secondary}</p>
            </div>
            <div className="flex gap-1">
              <button className="grid h-8 w-8 place-items-center rounded-lg hover:bg-secondary" aria-label="Edit"><Pencil className="h-3.5 w-3.5" /></button>
              <button className="grid h-8 w-8 place-items-center rounded-lg hover:bg-secondary text-destructive" aria-label="Delete"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
