import {
  Search,
  CheckCheck,
  Network,
  Link2,
  NotebookPen,
  Calendar,
  PenLine,
  FolderClosed,
  LayoutTemplate,
  Bell,
  PieChart,
  Flag,
  CalendarDays,
  Target,
  Sparkles,
  Code2,
  Milestone,
  FileStack,
  Zap,
  SquarePen,
  Timer,
  MessageCircleQuestion,
  ListTree,
  Gauge,
  MonitorPlay,
  LayoutGrid,
  KeyRound,
  Mail,
  BarChart3,
  Clock,
  Columns3,
  Puzzle,
  Users,
  type LucideIcon,
} from "lucide-react";

type Cell = { label: string; icon: LucideIcon };

const CELLS: Cell[] = [
  { label: "Dependencies", icon: Network },
  { label: "Connected Search", icon: Search },
  { label: "Tasks", icon: CheckCheck },
  { label: "Mind Maps", icon: ListTree },
  { label: "Wikis", icon: Link2 },
  { label: "AI Notetaker", icon: NotebookPen },
  { label: "Calendar", icon: Calendar },
  { label: "Proofing", icon: PenLine },
  { label: "Portfolios", icon: FolderClosed },
  { label: "Templates", icon: LayoutTemplate },
  { label: "Reminders", icon: Bell },
  { label: "Reporting", icon: PieChart },
  { label: "Goals", icon: Flag },
  { label: "Sprints", icon: CalendarDays },
  { label: "Custom Status", icon: Target },
  { label: "AI Writer", icon: Sparkles },
  { label: "API Calls", icon: Code2 },
  { label: "Milestones", icon: Milestone },
  { label: "Forms", icon: FileStack },
  { label: "Automations", icon: Zap },
  { label: "Custom Fields", icon: SquarePen },
  { label: "Timesheets", icon: Timer },
  { label: "AI Q&A", icon: MessageCircleQuestion },
  { label: "Priorities", icon: Gauge },
  { label: "Time Estimates", icon: Clock },
  { label: "Clips", icon: MonitorPlay },
  { label: "Everything view", icon: LayoutGrid },
  { label: "Single Sign-On", icon: KeyRound },
  { label: "Emails", icon: Mail },
  { label: "Dashboards", icon: BarChart3 },
  { label: "Time Tracking", icon: Timer },
  { label: "Kanban Boards", icon: Columns3 },
  { label: "Integrations", icon: Puzzle },
  { label: "Guests", icon: Users },
];

/** Slots occupied by the two large product tiles (row, col) on the 7-col grid. */
const BIG_SLOTS = new Set(["2-3", "2-4", "3-3", "3-4", "2-5", "2-6", "3-5", "3-6"]);

const ROWS = 5;
const COLS = 7;

function SmallCell({ cell, row, col }: { cell: Cell; row: number; col: number }) {
  const Icon = cell.icon;
  return (
    <div
      className="group flex flex-col items-center justify-center gap-3 border-r border-b border-border/70 px-2 py-10 text-center"
      style={{ gridRow: row, gridColumn: col }}
    >
      <Icon className="size-6 text-foreground/70 transition-colors group-hover:text-foreground" strokeWidth={1.6} />
      <span className="text-[15px] font-medium leading-tight text-foreground/85">{cell.label}</span>
    </div>
  );
}

function BigTile({
  title,
  row,
  col,
  tone,
  children,
}: {
  title: string;
  row: string;
  col: string;
  tone: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="relative flex flex-col items-center justify-end gap-6 overflow-hidden border-r border-b border-border/70 p-6"
      style={{ gridRow: row, gridColumn: col, background: tone }}
    >
      <div className="flex w-full flex-1 items-center justify-center">{children}</div>
      <div className="flex items-center gap-2 pb-2">
        <span
          className="size-7 rounded-lg"
          style={{ backgroundImage: "var(--gradient-brand)" }}
          aria-hidden
        />
        <span className="text-2xl font-extrabold tracking-tight">{title}</span>
      </div>
    </div>
  );
}

function MockBoard() {
  return (
    <div className="flex w-full max-w-md gap-3">
      {[
        { label: "Needs Updates", count: 5, dot: "var(--brand-orange)" },
        { label: "Closed", count: 3, dot: "oklch(0.72 0.15 155)" },
      ].map((col) => (
        <div key={col.label} className="flex-1 rounded-xl bg-background/85 p-3 shadow-[var(--shadow-card)]">
          <div className="mb-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5 rounded-full bg-muted px-2 py-1 text-[11px] font-semibold">
              <span className="size-2 rounded-full" style={{ background: col.dot }} />
              {col.label}
            </span>
            <span className="text-[11px] text-muted-foreground">{col.count}</span>
          </div>
          <div className="space-y-2">
            <div className="h-2 w-4/5 rounded-full bg-muted" />
            <div className="h-2 w-2/3 rounded-full bg-muted" />
            <div className="h-2 w-1/2 rounded-full bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}

function MockDoc() {
  return (
    <div className="relative w-full max-w-md">
      <div className="absolute -left-2 top-4 h-32 w-28 rounded-xl bg-background/70 shadow-[var(--shadow-card)]" />
      <div className="relative ml-8 rounded-xl bg-background/90 p-4 shadow-[var(--shadow-card)]">
        <p className="text-[13px] font-bold">Convergence Brief</p>
        <div className="mt-3 space-y-2">
          <div className="h-2 w-1/2 rounded-full" style={{ backgroundImage: "var(--gradient-brand)", opacity: 0.5 }} />
          <div className="h-2 w-full rounded-full bg-muted" />
          <div className="h-2 w-5/6 rounded-full bg-muted" />
          <div className="h-2 w-2/3 rounded-full bg-muted" />
          <div className="h-2 w-4/6 rounded-full bg-muted" />
        </div>
      </div>
    </div>
  );
}

export function HeroGrid() {
  const smalls: { cell: Cell; row: number; col: number }[] = [];
  let i = 0;
  for (let row = 1; row <= ROWS; row++) {
    for (let col = 1; col <= COLS; col++) {
      if (BIG_SLOTS.has(`${row}-${col}`)) continue;
      const cell = CELLS[i % CELLS.length]!;
      i++;
      smalls.push({ cell, row, col });
    }
  }

  return (
    <section className="relative overflow-hidden pt-20 pb-4">
      <div className="mx-auto max-w-5xl px-5 text-center">
        <h1 className="text-balance text-5xl font-extrabold leading-[1.05] sm:text-6xl md:text-7xl">
          All apps, AI Agents,
          <br />
          and humans in <span className="text-gradient-brand">Nimbus</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          100+ products to replace fragmented software &amp; maximize human productivity.
        </p>
      </div>

      <div
        className="mt-16 border-t border-border/70"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent), linear-gradient(to bottom, black 85%, transparent)",
          maskComposite: "intersect",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent), linear-gradient(to bottom, black 85%, transparent)",
          WebkitMaskComposite: "source-in",
        }}
      >
        <div className="mx-auto hidden max-w-[1400px] grid-cols-7 border-l border-border/70 md:grid">
          {smalls.map(({ cell, row, col }) => (
            <SmallCell key={`${row}-${col}`} cell={cell} row={row} col={col} />
          ))}
          <BigTile
            title="Projects"
            row="2 / span 2"
            col="3 / span 2"
            tone="linear-gradient(180deg, color-mix(in oklab, var(--brand-orange) 16%, transparent), transparent)"
          >
            <MockBoard />
          </BigTile>
          <BigTile
            title="Docs"
            row="2 / span 2"
            col="5 / span 2"
            tone="linear-gradient(180deg, color-mix(in oklab, var(--brand-blue) 16%, transparent), transparent)"
          >
            <MockDoc />
          </BigTile>
        </div>

        {/* compact grid on small screens */}
        <div className="grid grid-cols-3 border-l border-border/70 md:hidden bg-red-500">
          {CELLS.slice(0, 12).map((cell) => {
            const Icon = cell.icon;
            return (
              <div
                key={cell.label}
                className="flex flex-col items-center gap-2 border-r border-b border-border/70 px-2 py-7 text-center"
              >
                <Icon className="size-5 text-foreground/70" strokeWidth={1.6} />
                <span className="text-[13px] font-medium leading-tight">{cell.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
