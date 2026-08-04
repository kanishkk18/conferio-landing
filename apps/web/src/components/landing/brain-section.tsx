import { Apple, Monitor, Smartphone, Check } from "lucide-react";

function BrainMark({ className = "size-10" }: { className?: string }) {
  return (
    <span
      className={`inline-block rounded-full ${className}`}
      style={{ backgroundImage: "var(--gradient-brand)", filter: "blur(0.2px)" }}
      aria-hidden
    />
  );
}

const PILLARS = [
  {
    eyebrow: "Context",
    copy: "Nimbus Brain sees your tasks, docs, and conversations. It doesn't need a brief because it knows what's happening in real-time.",
    visual: <ContextVisual />,
  },
  {
    eyebrow: "Intelligence",
    copy: "Brain picks the best AI model for each job. One subscription. Every frontier model running with full context.",
    visual: <ModelsVisual />,
  },
  {
    eyebrow: "Personality",
    copy: "Brain learns how you and your team talk: your tone, your shorthand, your preferences.",
    visual: <MemoryVisual />,
  },
];

function ContextVisual() {
  return (
    <div className="relative h-48">
      <div className="absolute left-2 top-2 flex size-14 items-center justify-center rounded-2xl border border-ink-border bg-ink">
        <BrainMark className="size-7" />
      </div>
      {[0, 1, 2].map((n) => (
        <div
          key={n}
          className="absolute rounded-2xl border border-ink-border bg-white/[0.04]"
          style={{ left: 40 + n * 34, top: 24 + n * 34, width: 220, height: 64 }}
        >
          <div className="flex gap-1.5 p-3">
            <span className="size-1.5 rounded-full bg-white/30" />
            <span className="size-1.5 rounded-full bg-white/30" />
            <span className="size-1.5 rounded-full bg-white/30" />
          </div>
        </div>
      ))}
    </div>
  );
}

function ModelsVisual() {
  const models = ["Brain", "GPT", "Claude Opus", "Gemini"];
  return (
    <div className="rounded-2xl border border-ink-border bg-white/[0.04] p-3">
      <p className="px-2 pb-2 text-sm text-ink-muted">Best models</p>
      {models.map((m, idx) => (
        <div
          key={m}
          className={`flex items-center gap-2 rounded-xl px-2 py-2 text-[15px] ${
            idx === 0 ? "bg-white/[0.07]" : ""
          }`}
        >
          <BrainMark className="size-4" />
          <span className="text-ink-foreground">{m}</span>
          {idx === 0 && <Check className="ml-auto size-4 text-ink-foreground" />}
        </div>
      ))}
    </div>
  );
}

function MemoryVisual() {
  const rows = [
    ["tone", '"direct, no fluff"'],
    ["sprint_methods", '"story points"'],
    ["reports_to", '"VP Engineering"'],
    ["prefers", '"tables over bullets"'],
    ["projects", '"Platform Migration"'],
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-ink-border">
      <div className="h-1 w-full" style={{ backgroundImage: "var(--gradient-brand)" }} />
      <div className="divide-y divide-white/10 font-mono text-[12px]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-4 px-4 py-2.5">
            <span className="text-ink-foreground">{k}</span>
            <span className="truncate text-brand-pink">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const BENTO = [
  {
    title: "Memory & preferences",
    copy: "Brain keeps track of how you like to work, and gets smarter every time you use Nimbus.",
  },
  {
    title: "Every AI, unlimited",
    copy: "GPT, Claude Opus, Gemini, and more. Every model runs with full knowledge of your work.",
  },
  {
    title: "Multiplayer AI",
    copy: "The more your team uses Brain, the more it knows, the more useful it gets for everyone.",
  },
  {
    title: "Connected apps & any MCP",
    copy: "Brain taps Google Drive, GitHub, Salesforce, and more to get you answers and insights.",
  },
  {
    title: "Ambient intelligence",
    copy: "Brain surfaces relevant context, related tasks, and smart suggestions before you even ask.",
  },
  {
    title: "Deep search",
    copy: "Ask something complex. Brain checks your workspace, apps, and the web for answers.",
  },
];

export function BrainSection() {
  return (
    <section className="relative overflow-hidden bg-black text-ink-foreground">
      {/* aurora hero */}
      <div className="relative px-5 pt-28 pb-24 text-center">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-aurora opacity-70" />
        <div className="relative mx-auto max-w-4xl">
          <div className="flex items-center justify-center gap-4">
            <BrainMark className="size-14" />
            <span className="text-5xl font-extrabold tracking-tight sm:text-6xl">
              Brain<sup className="text-3xl">2</sup>
            </span>
          </div>
          <h2 className="mt-10 text-balance text-5xl font-extrabold leading-[1.05] sm:text-7xl">
            The best AI is <em className="font-serif italic">your</em> AI
          </h2>
          <p className="mt-6 text-lg text-ink-muted">
            Already plugged into your team, your tools, and your tasks.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-ink-muted">
            <span className="eyebrow">Available everywhere</span>
            <span className="flex items-center gap-2 text-sm">
              <Apple className="size-4" /> macOS
            </span>
            <span className="flex items-center gap-2 text-sm">
              <Smartphone className="size-4" /> iOS
            </span>
            <span className="flex items-center gap-2 text-sm">
              <Monitor className="size-4" /> Windows
            </span>
            <span className="flex items-center gap-2 text-sm">
              <Smartphone className="size-4" /> Android
            </span>
          </div>
        </div>
      </div>

      {/* three pillars */}
      <div className="relative mx-auto grid max-w-6xl border-y border-ink-border md:grid-cols-3">
        {PILLARS.map((p, idx) => (
          <div
            key={p.eyebrow}
            className={`p-8 ${idx < 2 ? "md:border-r md:border-ink-border" : ""} border-b border-ink-border md:border-b-0`}
          >
            <p className="eyebrow text-ink-muted">{p.eyebrow}</p>
            <p className="mt-5 text-lg leading-relaxed">{p.copy}</p>
            <div className="mt-10">{p.visual}</div>
          </div>
        ))}
      </div>

      {/* bento */}
      <div className="px-5 py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-4xl font-extrabold sm:text-6xl">
            Nothing comes close to Brain<sup className="text-2xl">2</sup>
          </h2>
          <p className="mt-4 text-lg text-ink-muted">We rebuilt Brain from the ground up.</p>
        </div>
        <div className="mx-auto mt-16 grid max-w-6xl border-t border-l border-ink-border sm:grid-cols-2 lg:grid-cols-3">
          {BENTO.map((b) => (
            <div key={b.title} className="border-r border-b border-ink-border p-8">
              <p className="eyebrow text-ink-muted">{b.title}</p>
              <p className="mt-5 max-w-sm text-[17px] leading-relaxed text-ink-foreground/90">{b.copy}</p>
              <div className="mt-10 h-28 rounded-2xl border border-ink-border bg-white/[0.03]">
                <div className="h-full w-full rounded-2xl bg-aurora opacity-25" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="px-5 pb-32 text-center">
        <h2 className="mx-auto max-w-3xl text-balance text-4xl font-extrabold leading-tight sm:text-6xl">
          The only AI that actually knows your work
        </h2>
        <div className="mt-10 flex flex-col items-center gap-5">
          <a
            href="#signup"
            className="rounded-xl bg-ink-foreground px-7 py-3.5 text-lg font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Get Started with Brain
          </a>
          <a href="#learn" className="text-ink-muted underline-offset-4 hover:underline">
            Learn more
          </a>
        </div>
      </div>
    </section>
  );
}
