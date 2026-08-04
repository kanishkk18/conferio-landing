import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

type Solution = {
  tab: string;
  headline: string;
  emphasis: string;
  copy: string;
  bullets: string[];
  agents: string[];
};

const SOLUTIONS: Solution[] = [
  {
    tab: "Projects",
    headline: "Deliver projects on time,",
    emphasis: "every time",
    copy: "Get your team, department, and company running smoothly with the industry's best project management solution.",
    bullets: [
      "Manage complex projects at scale",
      "Bring strategic initiatives to life",
      "Detect and mitigate project risks",
    ],
    agents: [
      "Intake Agent standardizes project kickoff",
      "Assign Agent determines task owners",
      "PM Agent tracks deliverables + timelines",
      "Live Answers Agent keeps everyone informed",
    ],
  },
  {
    tab: "Marketing",
    headline: "Ship campaigns faster,",
    emphasis: "on brand",
    copy: "Plan, produce, and launch every campaign from one workspace your whole marketing org actually enjoys using.",
    bullets: [
      "Run campaigns end to end",
      "Keep creative reviews moving",
      "Prove impact with live dashboards",
    ],
    agents: [
      "Brief Agent turns requests into briefs",
      "Copy Agent drafts on-brand variants",
      "Traffic Agent balances the creative queue",
      "Recap Agent reports weekly performance",
    ],
  },
  {
    tab: "Product & Eng",
    headline: "Build what matters,",
    emphasis: "sprint after sprint",
    copy: "Roadmaps, sprints, and shipping logs connected to the docs and conversations your engineers already live in.",
    bullets: ["Plan sprints in minutes", "Track velocity honestly", "Close the loop on bugs"],
    agents: [
      "Triage Agent routes incoming bugs",
      "Standup Agent summarizes progress",
      "Release Agent drafts changelogs",
      "Risk Agent flags slipping work",
    ],
  },
  {
    tab: "IT",
    headline: "Resolve requests,",
    emphasis: "without the queue",
    copy: "Give IT a single front door for requests, assets, and approvals — with automation doing the repetitive work.",
    bullets: ["Standardize intake forms", "Automate approvals", "Track assets and access"],
    agents: [
      "Intake Agent classifies every ticket",
      "Access Agent handles provisioning",
      "SLA Agent escalates at-risk tickets",
      "Knowledge Agent answers repeat questions",
    ],
  },
  {
    tab: "HR",
    headline: "Hire and onboard,",
    emphasis: "beautifully",
    copy: "From pipeline to first ninety days, keep every candidate and new hire moving through a process that feels human.",
    bullets: ["Run structured hiring loops", "Automate onboarding checklists", "Keep policies findable"],
    agents: [
      "Sourcing Agent organizes candidates",
      "Scheduling Agent books interview loops",
      "Onboarding Agent preps day one",
      "Policy Agent answers people questions",
    ],
  },
  {
    tab: "Leadership",
    headline: "See the whole company,",
    emphasis: "in real time",
    copy: "Goals, portfolios, and rollups that stay current without a single status meeting on your calendar.",
    bullets: ["Track goals to outcomes", "Spot risk before it lands", "Get the weekly view automatically"],
    agents: [
      "Portfolio Agent rolls up initiatives",
      "Goal Agent updates progress",
      "Insight Agent surfaces anomalies",
      "Brief Agent writes your Monday recap",
    ],
  },
];

export function Solutions() {
  const [active, setActive] = useState(0);
  const s = SOLUTIONS[active]!;

  return (
    <section className="px-5 py-28 bg-white">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-black text-4xl font-extrabold sm:text-6xl">AI solutions for every team</h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Your key workflows, powered by Nimbus Agents.
        </p>
      </div>

      <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5">
        {SOLUTIONS.map((item, idx) => (
          <button
            key={item.tab}
            onClick={() => setActive(idx)}
            className={`rounded-full border px-5 py-2 text-[15px] font-medium transition-colors ${
              idx === active
                ? "border-ring text-ring"
                : "border-border text-black/80 hover:bg-secondary"
            }`}
          >
            {item.tab}
          </button>
        ))}
      </div>

      <div className="mx-auto bg-[#F8F9FA] mt-12 grid max-w-6xl items-center gap-10 rounded-[28px] p-8 sm:p-12 lg:grid-cols-2">
        <div>
          <h3 className="text-4xl text-black font-extrabold leading-[1.1] sm:text-5xl">
            {s.headline}
            <br />
            <span className="text-muted-foreground">{s.emphasis}</span>
          </h3>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">{s.copy}</p>
          <ul className="mt-8 space-y-3">
            {s.bullets.map((b) => (
              <li key={b} className="flex items-center gap-3 text-[17px]">
                <Check className="size-5 text-muted-foreground" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          {s.agents.map((a) => (
            <div
              key={a}
              className="flex items-center gap-4 rounded-2xl bg-white shadow-sm p-4 shadow-[var(--shadow-card)]"
            >
              <span
                className="size-10 shrink-0 rounded-full"
                style={{ backgroundImage: "var(--gradient-brand)" }}
                aria-hidden
              />
              <span className="text-[17px] font-medium">{a}</span>
            </div>
          ))}
          <a
            href="#explore"
            className="inline-flex items-center gap-2 rounded-xl bg-black px-5 py-3 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Explore solution <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
