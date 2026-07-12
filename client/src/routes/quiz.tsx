import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { useQuiz } from "@/lib/store";
import type { Concern, SkinType } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/quiz")({
  component: Quiz,
});

type Step = 0 | 1 | 2 | 3;

const skinTypes: { id: SkinType; desc: string }[] = [
  { id: "Oily", desc: "Shiny by midday, prone to breakouts." },
  { id: "Dry", desc: "Tight, sometimes flaky or dull." },
  { id: "Combination", desc: "Oily T-zone, drier cheeks." },
  { id: "Normal", desc: "Balanced, comfortable most days." },
];

const concernList: Concern[] = ["Acne", "Pigmentation", "Aging", "Dryness", "Redness", "Dullness"];

function Quiz() {
  const nav = useNavigate();
  const save = useQuiz((s) => s.save);
  const [step, setStep] = useState<Step>(0);
  const [skinType, setSkinType] = useState<SkinType | null>(null);
  const [concerns, setConcerns] = useState<Concern[]>([]);
  const [sensitivity, setSensitivity] = useState<"Low" | "Medium" | "High" | null>(null);
  const [budget, setBudget] = useState<"Low" | "Medium" | "Premium" | null>(null);

  const canNext = [!!skinType, concerns.length > 0, !!sensitivity, !!budget][step];

  const finish = () => {
    if (!skinType || !sensitivity || !budget) return;
    save({ skinType, concerns, sensitivity, budget, completedAt: new Date().toISOString() });
    nav({ to: "/recommendations" });
  };

  return (
    <SiteLayout>
      <div
        className="min-h-[80vh] flex items-center justify-center py-16"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, oklch(0.9 0.04 130 / 0.5), transparent 60%)",
        }}
      >
        <div className="container-page max-w-2xl">
          {/* Progress */}
          <div className="mb-10">
            <div className="flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground mb-2">
              <span>Ritual quiz</span>
              <span>Step {step + 1} of 4</span>
            </div>
            <div className="h-1 rounded-full bg-secondary overflow-hidden">
              <div className="h-full bg-primary transition-all duration-500" style={{ width: `${((step + 1) / 4) * 100}%` }} />
            </div>
          </div>

          <div key={step} className="fade-up">
            {step === 0 && (
              <StepWrap title="What's your skin type?" subtitle="Choose the one that describes most of your days.">
                <div className="grid gap-3 sm:grid-cols-2">
                  {skinTypes.map((s) => (
                    <Option key={s.id} selected={skinType === s.id} onClick={() => setSkinType(s.id)} title={s.id} desc={s.desc} />
                  ))}
                </div>
              </StepWrap>
            )}
            {step === 1 && (
              <StepWrap title="What would you like to focus on?" subtitle="Select up to three concerns.">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {concernList.map((c) => (
                    <Chip key={c} selected={concerns.includes(c)} onClick={() => {
                      setConcerns(concerns.includes(c) ? concerns.filter(x => x !== c) : concerns.length < 3 ? [...concerns, c] : concerns);
                    }}>{c}</Chip>
                  ))}
                </div>
              </StepWrap>
            )}
            {step === 2 && (
              <StepWrap title="How sensitive is your skin?" subtitle="Reactions to new products, weather, or fragrance.">
                <div className="grid gap-3 sm:grid-cols-3">
                  {(["Low", "Medium", "High"] as const).map((s) => (
                    <Option key={s} selected={sensitivity === s} onClick={() => setSensitivity(s)} title={s} desc={s === "Low" ? "Rarely reacts." : s === "Medium" ? "Occasional irritation." : "Reacts often, needs gentle care."} />
                  ))}
                </div>
              </StepWrap>
            )}
            {step === 3 && (
              <StepWrap title="What's your budget?" subtitle="We'll match products to what feels right.">
                <div className="grid gap-3 sm:grid-cols-3">
                  <Option selected={budget === "Low"} onClick={() => setBudget("Low")} title="Everyday" desc="Under $40 per product" />
                  <Option selected={budget === "Medium"} onClick={() => setBudget("Medium")} title="Mid range" desc="$40 – $80 per product" />
                  <Option selected={budget === "Premium"} onClick={() => setBudget("Premium")} title="Premium" desc="$80+ per product" />
                </div>
              </StepWrap>
            )}
          </div>

          <div className="mt-10 flex items-center justify-between">
            <button
              onClick={() => setStep(Math.max(0, step - 1) as Step)}
              disabled={step === 0}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            {step < 3 ? (
              <button
                disabled={!canNext}
                onClick={() => setStep((step + 1) as Step)}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-40 transition"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                disabled={!canNext}
                onClick={finish}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-40 transition"
              >
                See recommendations <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}

function StepWrap({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div>
      <h1 className="font-display text-3xl md:text-4xl leading-tight">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
      <div className="mt-8">{children}</div>
    </div>
  );
}

function Option({ selected, onClick, title, desc }: { selected: boolean; onClick: () => void; title: string; desc: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative text-left rounded-2xl border p-5 transition hover:border-primary/50",
        selected ? "border-primary bg-accent/30 ring-1 ring-primary" : "border-border bg-background",
      )}
    >
      {selected && <Check className="absolute top-4 right-4 h-4 w-4 text-primary" />}
      <p className="font-display text-lg">{title}</p>
      <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
    </button>
  );
}

function Chip({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-3 text-sm transition",
        selected ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary/50",
      )}
    >
      {children}
    </button>
  );
}
