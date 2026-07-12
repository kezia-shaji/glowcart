import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  return (
    <footer className="mt-24 border-t border-border/60 bg-secondary/40">
      <div className="container-page py-16 grid gap-10 md:grid-cols-4">
        <div>
          <div className="font-display text-2xl">Maison.Verte</div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            A quiet, considered approach to skincare — sourced from the world's most thoughtful brands.
          </p>
          <div className="mt-5 flex gap-3">
            <a href="#" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full border border-border hover:bg-background transition"><Instagram className="h-4 w-4" /></a>
            <a href="#" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full border border-border hover:bg-background transition"><Facebook className="h-4 w-4" /></a>
            <a href="#" aria-label="YouTube" className="grid h-9 w-9 place-items-center rounded-full border border-border hover:bg-background transition"><Youtube className="h-4 w-4" /></a>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-medium">About</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/">Our story</Link></li>
            <li><Link to="/">Journal</Link></li>
            <li><Link to="/">Sustainability</Link></li>
            <li><Link to="/">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-medium">Shop</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/shop">All products</Link></li>
            <li><Link to="/shop">Brands</Link></li>
            <li><Link to="/shop">Categories</Link></li>
            <li><Link to="/quiz">Skin quiz</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-medium">Newsletter</h3>
          <p className="mt-4 text-sm text-muted-foreground">
            Rituals, launches, and quiet notes — never noise.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Welcome to Maison.Verte");
              setEmail("");
            }}
            className="mt-4 flex gap-2"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="flex-1 rounded-full border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50"
            />
            <button className="rounded-full bg-primary px-4 py-2.5 text-xs font-medium tracking-wide text-primary-foreground hover:bg-primary/90 transition">Join</button>
          </form>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="container-page py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Maison.Verte. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Shipping</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
