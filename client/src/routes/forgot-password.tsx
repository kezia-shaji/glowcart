import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site-layout";

export const Route = createFileRoute("/forgot-password")({
  component: Forgot,
});

function Forgot() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <section className="container-page py-16 md:py-24">
        <div className="mx-auto max-w-md">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Password recovery</p>
          <h1 className="mt-2 font-display text-4xl">Reset your password.</h1>
          {sent ? (
            <div className="mt-8 rounded-2xl border border-border/60 bg-secondary/30 p-6 text-sm text-muted-foreground">
              We've sent a reset link to <b className="text-foreground">{email}</b>. Check your inbox.
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); toast.success("Reset link sent"); setSent(true); }}
              className="mt-8 space-y-4"
            >
              <label className="block text-xs">
                <span className="uppercase tracking-widest text-muted-foreground">Email</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50"
                />
              </label>
              <button className="w-full rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90">Send reset link</button>
            </form>
          )}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            <Link to="/login" className="text-foreground underline">Back to sign in</Link>
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
