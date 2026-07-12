import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth, useCart, useHydrated, useWishlist } from "@/lib/store";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/quiz", label: "Quiz" },
  { to: "/recommendations", label: "Recommendations" },
] as const;

export function SiteHeader() {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const cartCount = useCart((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const wishCount = useWishlist((s) => s.ids.length);
  const user = useAuth((s) => s.user);
  const hydrated = useHydrated();

  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobile(false), [pathname]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/shop", search: { q: q || undefined } as never });
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/60"
          : "bg-background/40 backdrop-blur-sm",
      )}
    >
      <div className="container-page flex h-16 items-center gap-4 md:h-20">
        <button
          type="button"
          className="md:hidden -ml-1 p-2"
          aria-label="Menu"
          onClick={() => setMobile((v) => !v)}
        >
          {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <Link to="/" className="font-display text-xl md:text-2xl tracking-tight">
          Maison<span className="text-olive-soft">.</span>Verte
        </Link>

        <nav className="hidden md:flex ml-8 items-center gap-7 text-sm">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-foreground/70 hover:text-foreground transition-colors relative"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={submitSearch} className="ml-auto hidden lg:flex items-center relative">
          <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products, ingredients…"
            className="w-72 rounded-full border border-border bg-secondary/50 pl-9 pr-4 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50"
            aria-label="Search"
          />
        </form>

        <div className="ml-auto lg:ml-3 flex items-center gap-1">
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-secondary transition-colors"
          >
            <Heart className="h-4.5 w-4.5" />
            {hydrated && wishCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-medium text-primary-foreground">
                {wishCount}
              </span>
            )}
          </Link>
          <Link
            to="/cart"
            aria-label="Cart"
            className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-secondary transition-colors"
          >
            <ShoppingBag className="h-4.5 w-4.5" />
            {hydrated && cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-medium text-primary-foreground">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            to={hydrated && user ? "/profile" : "/login"}
            aria-label="Profile"
            className="grid h-10 w-10 place-items-center rounded-full hover:bg-secondary transition-colors"
          >
            <User className="h-4.5 w-4.5" />
          </Link>
          {hydrated && user?.isAdmin && (
            <Link
              to="/admin"
              className="ml-1 hidden sm:inline-flex rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:bg-secondary transition"
            >
              Admin
            </Link>
          )}
        </div>
      </div>

      {mobile && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container-page py-4 flex flex-col gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="py-2 text-base text-foreground/80 hover:text-foreground"
                activeProps={{ className: "text-foreground font-medium" }}
              >
                {n.label}
              </Link>
            ))}
            <Link to="/wishlist" className="py-2 text-base text-foreground/80">Wishlist</Link>
            <Link to="/cart" className="py-2 text-base text-foreground/80">Cart</Link>
            <Link to={hydrated && user ? "/profile" : "/login"} className="py-2 text-base text-foreground/80">
              {hydrated && user ? "Profile" : "Sign in"}
            </Link>
            {hydrated && user?.isAdmin && <Link to="/admin" className="py-2 text-base">Admin</Link>}
            <form onSubmit={submitSearch} className="mt-3 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search"
                className="w-full rounded-full border border-border bg-secondary/50 pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50"
              />
            </form>
          </nav>
        </div>
      )}
    </header>
  );
}
