import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site-layout";
import { useAuth, useHydrated, useOrders, useQuiz, useWishlist } from "@/lib/store";
import { getProduct } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/profile")({
  component: Profile,
});

type Tab = "info" | "quiz" | "wishlist" | "orders";

function Profile() {
  const hydrated = useHydrated();
  const user = useAuth((s) => s.user);
  const update = useAuth((s) => s.update);
  const logout = useAuth((s) => s.logout);
  const quiz = useQuiz((s) => s.result);
  const wishIds = useWishlist((s) => s.ids);
  const orders = useOrders((s) => s.orders);
  const nav = useNavigate();
  const [tab, setTab] = useState<Tab>("info");
  const [name, setName] = useState(user?.name ?? "");

  if (!hydrated) return <SiteLayout><div className="container-page py-32" /></SiteLayout>;
  if (!user) {
    return (
      <SiteLayout>
        <div className="container-page py-32 text-center">
          <h1 className="font-display text-3xl">Please sign in.</h1>
          <Link to="/login" className="mt-4 inline-block underline">Sign in</Link>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="container-page pt-10 pb-16 grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside>
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground font-display">
              {user.name.slice(0, 1).toUpperCase()}
            </div>
            <div>
              <p className="font-display text-lg">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <nav className="mt-6 flex lg:flex-col gap-1 text-sm overflow-x-auto">
            {(["info", "quiz", "wishlist", "orders"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  "text-left px-4 py-2.5 rounded-full lg:rounded-xl whitespace-nowrap transition",
                  tab === t ? "bg-primary text-primary-foreground" : "hover:bg-secondary text-foreground/80",
                )}
              >
                {t === "info" ? "Personal info" : t === "quiz" ? "Quiz results" : t === "wishlist" ? "Wishlist" : "Orders"}
              </button>
            ))}
            <button onClick={() => { logout(); toast("Signed out"); nav({ to: "/" }); }} className="text-left px-4 py-2.5 rounded-xl text-muted-foreground hover:text-foreground">
              Sign out
            </button>
          </nav>
        </aside>

        <div className="min-w-0">
          {tab === "info" && (
            <div>
              <h1 className="font-display text-3xl">Personal information</h1>
              <div className="mt-6 max-w-md space-y-4">
                <label className="block text-xs">
                  <span className="uppercase tracking-widest text-muted-foreground">Name</span>
                  <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm" />
                </label>
                <label className="block text-xs">
                  <span className="uppercase tracking-widest text-muted-foreground">Email</span>
                  <input value={user.email} disabled className="mt-1.5 w-full rounded-xl border border-border bg-secondary/50 px-4 py-3 text-sm text-muted-foreground" />
                </label>
                <button onClick={() => { update({ name }); toast.success("Saved"); }} className="rounded-full bg-primary px-6 py-2.5 text-sm text-primary-foreground hover:bg-primary/90">Save changes</button>
              </div>
            </div>
          )}
          {tab === "quiz" && (
            <div>
              <h1 className="font-display text-3xl">Quiz results</h1>
              {quiz ? (
                <div className="mt-6 grid gap-3 sm:grid-cols-2 max-w-lg">
                  <Info label="Skin type" value={quiz.skinType} />
                  <Info label="Sensitivity" value={quiz.sensitivity} />
                  <Info label="Budget" value={quiz.budget} />
                  <Info label="Concerns" value={quiz.concerns.join(", ")} />
                  <Link to="/recommendations" className="sm:col-span-2 mt-2 inline-block rounded-full bg-primary px-6 py-2.5 text-sm text-center text-primary-foreground hover:bg-primary/90">View recommendations</Link>
                </div>
              ) : (
                <div className="mt-6"><Link to="/quiz" className="underline">Take the quiz</Link></div>
              )}
            </div>
          )}
          {tab === "wishlist" && (
            <div>
              <h1 className="font-display text-3xl">Wishlist</h1>
              <div className="mt-6 space-y-2 text-sm">
                {wishIds.length === 0 ? <p className="text-muted-foreground">Nothing saved yet.</p> : wishIds.map((id) => {
                  const p = getProduct(id);
                  if (!p) return null;
                  return <Link key={id} to="/product/$id" params={{ id }} className="flex justify-between border-b border-border/60 py-3 hover:text-primary"><span>{p.name}</span><span>${p.price.toFixed(2)}</span></Link>;
                })}
              </div>
            </div>
          )}
          {tab === "orders" && (
            <div>
              <h1 className="font-display text-3xl">Order history</h1>
              {orders.length === 0 ? (
                <p className="mt-6 text-sm text-muted-foreground">No orders yet.</p>
              ) : (
                <div className="mt-6 space-y-4">
                  {orders.map((o) => (
                    <div key={o.id} className="rounded-2xl border border-border/60 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-xs uppercase tracking-widest text-muted-foreground">Order {o.id}</p>
                          <p className="text-sm">{new Date(o.createdAt).toLocaleDateString()}</p>
                        </div>
                        <p className="font-display text-lg">${o.total.toFixed(2)}</p>
                      </div>
                      <ul className="mt-3 text-sm text-muted-foreground space-y-1">
                        {o.items.map((i, idx) => <li key={idx}>{i.quantity} × {i.name}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border/60 p-4">
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm">{value}</p>
    </div>
  );
}
