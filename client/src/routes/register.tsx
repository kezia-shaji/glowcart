import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site-layout";
import { useAuth } from "@/lib/store";

export const Route = createFileRoute("/register")({
  component: Register,
});

function Register() {
  const nav = useNavigate();
  const login = useAuth((s) => s.login);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SiteLayout>
      <section className="container-page py-16 md:py-24">
        <div className="mx-auto max-w-md">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Begin your ritual</p>
          <h1 className="mt-2 font-display text-4xl">Create account.</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (password.length < 6) return toast.error("Password must be at least 6 characters");
              login(email, name);
              toast.success("Account created");
              nav({ to: "/quiz" });
            }}
            className="mt-8 space-y-4"
          >
            <Field label="Full name" value={name} onChange={setName} required />
            <Field label="Email" type="email" value={email} onChange={setEmail} required />
            <Field label="Password" type="password" value={password} onChange={setPassword} required />
            <button className="w-full rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90">Create account</button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account? <Link to="/login" className="text-foreground underline">Sign in</Link>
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
