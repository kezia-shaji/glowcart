import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site-layout";
import { useAuth } from "@/lib/store";

export const Route = createFileRoute("/login")({
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const login = useAuth((s) => s.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SiteLayout>
      <section className="container-page py-16 md:py-24">
        <div className="mx-auto max-w-md">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Welcome back</p>
          <h1 className="mt-2 font-display text-4xl">Sign in.</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Tip: use an email starting with <code className="text-foreground">admin</code> to access the admin dashboard.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              login(email);
              toast.success("Welcome back");
              nav({ to: "/" });
            }}
            className="mt-8 space-y-4"
          >
            <Field label="Email" type="email" value={email} onChange={setEmail} required />
            <Field label="Password" type="password" value={password} onChange={setPassword} required />
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-muted-foreground"><input type="checkbox" className="accent-primary" /> Remember me</label>
              <Link to="/forgot-password" className="underline text-muted-foreground hover:text-foreground">Forgot password?</Link>
            </div>
            <button className="w-full rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90">Sign in</button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            New here? <Link to="/register" className="text-foreground underline">Create an account</Link>
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, type = "text", value, onChange, required }: { label: string; type?: string; value: string; onChange: (v: string) => void; required?: boolean }) {
  return (
    <label className="block text-xs">
      <span className="uppercase tracking-widest text-muted-foreground">{label}</span>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/50"
      />
    </label>
  );
}
