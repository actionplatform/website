import { ArrowLeft, ArrowUpRight, Check, ClipboardCopy, GitPullRequest, ChevronDown, ChevronRight, Cloud, ExternalLink, FolderGit2, GitBranch, Layers, LayoutDashboard, LayoutTemplate, ListChecks, Loader2, MoreHorizontal, PanelLeftClose, Plug, RefreshCw, Rocket, Settings, Shield, Tag, Target, Users, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Fragment } from "react";
import type { ReactNode } from "react";
import { Logo } from "@/components/logo";
import { Badge } from "@/components/ui/badge";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/panel";
import { cn } from "@/lib/utils";
import { LiveStatus } from "./reveal";

type Destination = { label: string; short: string; icon: LucideIcon; group: string };

const DESTINATIONS: Destination[] = [
  { label: "Dashboard", short: "Home", icon: LayoutDashboard, group: "Workspace" },
  { label: "Projects", short: "Projects", icon: FolderGit2, group: "Workspace" },
  { label: "Templates", short: "Templates", icon: LayoutTemplate, group: "Workspace" },
  { label: "Connect", short: "Connect", icon: Plug, group: "Integrations" },
  { label: "Team", short: "Team", icon: Users, group: "Organization" },
  { label: "Settings", short: "Settings", icon: Settings, group: "Organization" },
  { label: "Admin", short: "Admin", icon: Shield, group: "Organization" },
];

const GROUPS = DESTINATIONS.reduce<{ name: string; items: Destination[] }[]>((acc, d) => {
  const last = acc[acc.length - 1];
  if (last?.name === d.group) last.items.push(d);
  else acc.push({ name: d.group, items: [d] });
  return acc;
}, []);

const APP_ITEMS: { label: string; icon: LucideIcon }[] = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Releases", icon: Rocket },
  { label: "Scopes", icon: Target },
  { label: "Deployments", icon: Cloud },
  { label: "Pipelines", icon: Workflow },
  { label: "Settings", icon: Settings },
];

function Rail({ active, expanded }: { active: string; expanded: boolean }) {
  return (
    <div className={cn("flex shrink-0 flex-col border-r border-border bg-sidebar py-3.5", expanded ? "w-[232px] items-stretch px-3" : "w-[72px] items-center")}>
      {expanded ? (
        <div className="flex items-center gap-2.5 px-1.5"><Logo className="size-6" /><span className="text-[15px] font-semibold">action-platform</span></div>
      ) : (
        <Logo className="size-6" />
      )}
      <div className={cn("mt-3.5 flex items-center gap-3", expanded ? "rounded-[7px] px-1.5 py-1" : "justify-center")}>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-xs font-semibold">A</span>
        {expanded && <span className="min-w-0 flex-1 truncate text-sm font-medium">acme</span>}
      </div>
      <nav aria-label="Main" className={cn("mt-3.5 flex flex-1 flex-col", expanded ? "gap-3" : "items-center gap-1.5")}>
        {expanded
          ? GROUPS.map((g) => (
              <div key={g.name} role="group" aria-label={g.name} className="flex flex-col gap-0.5">
                <div className="px-3 pb-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">{g.name}</div>
                {g.items.map(({ label, icon: Icon }) => (
                  <div key={label} aria-current={label === active ? "page" : undefined} className={cn("flex h-10 items-center gap-3 rounded-[10px] px-3 text-sm", label === active ? "bg-surface-selected text-foreground" : "text-secondary")}><Icon className="size-[18px] shrink-0" strokeWidth={1.75} />{label}</div>
                ))}
              </div>
            ))
          : DESTINATIONS.map(({ label, short, icon: Icon }) => (
              <div key={label} aria-label={label} aria-current={label === active ? "page" : undefined} className={cn("flex h-[52px] w-14 shrink-0 flex-col items-center justify-center gap-1.5 rounded-[10px]", label === active ? "bg-surface-selected text-foreground" : "text-secondary")}>
                <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                <span className="text-[10px] leading-none" aria-hidden="true">{short}</span>
              </div>
            ))}
      </nav>
      <div className={cn("mt-3.5 flex flex-col gap-1.5", !expanded && "items-center")}>
        <div className={cn("flex h-10 items-center rounded-[10px] text-secondary", expanded ? "w-full gap-3 px-3 text-sm" : "w-14 justify-center")}>
          <PanelLeftClose className={cn("size-[18px] shrink-0", !expanded && "rotate-180")} strokeWidth={1.75} aria-hidden="true" />
          {expanded && <span className="flex-1">Collapse</span>}
        </div>
        <div className={cn("flex items-center gap-3", expanded && "px-1.5")}>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-selected text-xs font-semibold">FC</span>
          {expanded && <span className="min-w-0 truncate text-sm">fernando</span>}
        </div>
      </div>
    </div>
  );
}

function AppPanel({ project, app, active }: { project: string; app: string; active: string }) {
  return (
    <nav aria-label={app} className="hidden w-[220px] shrink-0 border-r border-border bg-background py-2 lg:block">
      <div className="mx-3 my-0.5 flex h-10 items-center gap-3 rounded-[7px] border border-transparent px-3 text-sm text-secondary"><ArrowLeft className="size-[18px]" strokeWidth={1.75} /><span className="truncate">{project}</span></div>
      <div className="mx-5 mb-1 mt-3 truncate font-mono text-xs text-muted-foreground">{app}</div>
      {APP_ITEMS.map(({ label, icon: Icon }) => (
        <div key={label} aria-current={label === active ? "page" : undefined} className={cn("mx-3 my-0.5 flex h-10 items-center gap-3 rounded-[7px] border px-3 text-sm", label === active ? "border-border bg-surface-selected text-foreground" : "border-transparent text-secondary")}><Icon className="size-[18px]" strokeWidth={1.75} />{label}</div>
      ))}
    </nav>
  );
}

export function Frame({ children, active, title, panel, expanded = false, className }: { children: ReactNode; active: string; title: string; panel?: ReactNode; expanded?: boolean; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-border bg-background text-left shadow-[0_1px_0_#1f1f1f]", className)} aria-label={`${title} screen`} role="img">
      <div className="flex">
        <div className="hidden md:flex"><Rail active={active} expanded={expanded} /></div>
        {panel}
        <div className="min-w-0 flex-1">
          <div className="flex h-14 items-center gap-2.5 border-b border-border bg-sidebar px-4 md:hidden"><Logo className="size-5" /><span className="text-[15px] font-semibold">action-platform</span></div>
          <div className="p-4 md:p-6">{children}</div>
        </div>
      </div>
    </div>
  );
}

function AppHeader({ project, app, labels, synced = "Last synced 4 min ago" }: { project: string; app: string; labels: string[]; synced?: string }) {
  return (
    <header className="mb-5">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-muted-foreground"><span>Projects</span><span aria-hidden>/</span><span>{project}</span><span aria-hidden>/</span><span className="text-secondary">{app}</span></nav>
      <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0">
          <div className="text-[28px] font-semibold leading-[34px] tracking-[-0.02em]">{app}</div>
          <div className="mt-1.5 inline-flex items-center gap-2 font-mono text-[13px] text-secondary"><GitBranch className="size-4" strokeWidth={1.75} />acme/{app}<ExternalLink className="size-3.5" strokeWidth={1.75} /></div>
          <div className="mt-3 flex flex-wrap gap-1.5">{labels.map((l) => <span key={l} className="flex h-[26px] items-center rounded-full border border-[#2d2d2d] px-2.5 text-xs text-secondary">{l}</span>)}</div>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex h-[38px] min-w-[104px] items-center justify-center gap-2 rounded-[7px] border border-[#303030] px-3.5 text-sm"><RefreshCw className="size-4" strokeWidth={1.75} />Sync</span>
          <span className="hidden text-[13px] text-muted-foreground sm:block">{synced}</span>
          <span className="flex size-[38px] items-center justify-center rounded-[7px] border border-[#303030] text-secondary"><MoreHorizontal className="size-[18px]" strokeWidth={1.75} /></span>
        </div>
      </div>
    </header>
  );
}

function Tabs({ label, tabs, active }: { label: string; tabs: string[]; active: string }) {
  return (
    <nav aria-label={label} className="mb-5 overflow-x-auto border-b border-border">
      <ul className="flex gap-1">
        {tabs.map((t) => (
          <li key={t} aria-current={t === active ? "page" : undefined} className={cn("-mb-px flex h-11 shrink-0 items-center border-b-2 px-3 text-sm", t === active ? "border-foreground text-foreground" : "border-transparent text-secondary")}>{t}</li>
        ))}
      </ul>
    </nav>
  );
}

const STRATEGIES = [
  { label: "Recreate", text: "Replace all instances at once." },
  { label: "Rolling", text: "Gradually replace existing instances." },
  { label: "Blue-Green", text: "Swap traffic in blocks, on an interval, with monitoring." },
  { label: "Canary", text: "Progressively shift production traffic." },
  { label: "Shadow", text: "Mirror traffic to a new version." },
];

const STEPS = [
  { label: "Deploy new version", weight: null, note: null, time: "21s", state: "done" },
  { label: "Health check", weight: null, note: null, time: "4s", state: "done" },
  { label: "Shift traffic", weight: 10, note: null, time: "2s", state: "done" },
  { label: "Wait", weight: null, note: "5m", time: "5m 00s", state: "done" },
  { label: "Shift traffic", weight: 50, note: null, time: "", state: "active" },
  { label: "Shift traffic", weight: 100, note: null, time: "", state: "idle" },
  { label: "Retire old version", weight: null, note: null, time: "", state: "idle" },
] as const;

const TARGETS = [
  { name: "aws/lambda", runner: "platform worker", scopes: "dev · prod" },
  { name: "dokploy", runner: "platform worker", scopes: "staging" },
  { name: "github_actions", runner: "dispatched", scopes: "prod-eu" },
  { name: "jenkins", runner: "dispatched", scopes: "prod-us" },
];

const LOG = ["$ shift traffic 50% · shop-api:0.0.2", "alias live → 0.0.2 weight 0.5", "health /health 200 ok", "waiting for the next step…"];

function StepRow({ step, last }: { step: (typeof STEPS)[number]; last: boolean }) {
  const tone = step.state === "done" ? "border-status-ok/40 bg-status-ok/10 text-status-ok" : step.state === "active" ? "border-status-warn/40 bg-status-warn/10 text-status-warn" : "border-border text-muted-foreground";
  const open = step.state === "active";
  return (
    <li className="relative pl-9">
      {!last && <span aria-hidden className="absolute bottom-0 left-[11px] top-7 w-px bg-border-subtle" />}
      <span aria-hidden className={cn("absolute left-0 top-1.5 inline-flex size-[23px] items-center justify-center rounded-full border", tone)}>
        {step.state === "done" ? <Check className="size-3" strokeWidth={2} /> : step.state === "active" ? <Loader2 className="size-3 animate-spin motion-reduce:animate-none" strokeWidth={2} /> : <span className="size-1.5 rounded-full bg-current" />}
      </span>
      <div className="flex items-center gap-2 px-2 py-2 text-sm">
        <span className="font-medium">{step.label}</span>
        {step.weight !== null && <span className="rounded-full border border-border px-1.5 font-mono text-xs text-secondary">{step.weight}%</span>}
        {step.note && <span className="text-[13px] text-secondary">{step.note}</span>}
        <span className="ml-auto flex items-center gap-2 text-xs text-secondary">{step.time}{step.state !== "idle" && <ChevronRight className={cn("size-3.5", open && "rotate-90")} strokeWidth={1.75} />}</span>
      </div>
      {open && (
        <pre className="mb-2 ml-2 overflow-x-auto rounded-md border border-border bg-background p-3 font-mono text-xs leading-5 text-secondary">{LOG.map((l, i) => <div key={i} className={i === 0 ? "text-foreground" : undefined}>{l}</div>)}</pre>
      )}
    </li>
  );
}

export function DeploymentsScreen() {
  const rows = [
    { status: <LiveStatus />, stage: "dev", strategy: "Canary", version: "0.0.2", duration: "—", by: "fernando", when: "just now" },
    { status: <Badge tone="success">Successful</Badge>, stage: "prod", strategy: "Rolling", version: "0.0.1", duration: "48s", by: "fernando", when: "2h ago" },
    { status: <Badge tone="danger">Failed</Badge>, stage: "dev", strategy: "Recreate", version: "0.0.1", duration: "12s", by: "ci", when: "yesterday" },
  ];
  const field = "flex h-[42px] items-center gap-2 rounded-[7px] border border-border bg-background px-3 font-mono text-sm";
  const panel = <AppPanel project="shop" app="shop-api" active="Deployments" />;
  return (
    <div className="space-y-4">
      <Frame active="Projects" title="shop-api · New deployment" panel={panel}>
        <AppHeader project="shop" app="shop-api" labels={["web", "python", "ci: github"]} />
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <Panel>
            <PanelHeader title="Deploy" aside={<Badge className="font-mono">aws/lambda</Badge>} />
            <PanelBody className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div><div className="mb-1.5 text-sm text-secondary">Release</div><div className={field}><Tag className="size-3.5 text-secondary" strokeWidth={1.75} />v0.0.2<ChevronDown className="ml-auto size-3.5 text-secondary" strokeWidth={1.75} /></div></div>
                <div><div className="mb-1.5 text-sm text-secondary">Scope</div><div className={field}><Cloud className="size-3.5 text-secondary" strokeWidth={1.75} />dev<ChevronDown className="ml-auto size-3.5 text-secondary" strokeWidth={1.75} /></div></div>
              </div>
              <section aria-label="Deployment strategy" className="space-y-2 border-t border-border-subtle pt-4">
                <div className="text-sm font-medium">Deployment strategy</div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 2xl:grid-cols-3">
                  {STRATEGIES.map((s) => (
                    <div key={s.label} className={cn("rounded-lg border p-3", s.label === "Canary" ? "border-foreground bg-surface-selected" : "border-border")}>
                      <span className="block text-sm font-medium">{s.label}</span>
                      <span className="mt-0.5 block text-xs text-secondary">{s.text}</span>
                    </div>
                  ))}
                </div>
              </section>
              <div className="flex flex-wrap gap-2 border-t border-border-subtle pt-4">
                <span className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground"><Rocket className="size-3.5" strokeWidth={1.75} /> Deploy to dev</span>
                <span className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-sm"><ListChecks className="size-3.5" strokeWidth={1.75} /> Run preflight</span>
              </div>
            </PanelBody>
          </Panel>
          <Panel className="hidden xl:block">
            <PanelHeader title="Summary" />
            <div className="divide-y divide-border-subtle text-sm">
              {[["Target", "aws/lambda"], ["Release", "v0.0.2 · stable"], ["Scope", "dev"], ["Version", "0.0.2"], ["Strategy", "Canary"], ["Readiness", "Ready at v0.0.2"]].map(([k, v]) => <div key={k} className="flex gap-3 px-4 py-2.5"><span className="w-20 text-secondary">{k}</span><span className="font-mono">{v}</span></div>)}
            </div>
          </Panel>
        </div>
      </Frame>
      <Frame active="Projects" title="shop-api · Deployments" panel={panel}>
        <div className="space-y-4">
          <Panel>
            <PanelHeader title="Rollout" aside={<span className="inline-flex items-center gap-2"><span className="font-mono text-sm text-secondary">aws/lambda</span><Badge tone="warning">Running</Badge></span>} />
            <PanelBody className="space-y-5 text-sm">
              <dl className="grid grid-cols-1 gap-x-6 gap-y-3 min-[400px]:grid-cols-2 sm:grid-cols-4">
                {[["Strategy", "Canary"], ["Configuration", "10% → 50% → 100%"], ["Rollback", "Automatic"], ["Approval · bake", "Not required · 5m"]].map(([k, v]) => <div key={k} className="min-w-0"><dt className="text-xs text-secondary">{k}</dt><dd className="mt-0.5 truncate text-sm font-medium">{v}</dd></div>)}
              </dl>
              <section aria-label="Traffic split">
                <div className="mb-1.5 flex items-center justify-between text-xs text-secondary"><span>Traffic</span><span className="font-mono">New version 50% · Current 50%</span></div>
                <div role="progressbar" aria-label="New version receives 50% of traffic" aria-valuemin={0} aria-valuemax={100} aria-valuenow={50} className="flex h-2 overflow-hidden rounded-full border border-border bg-background"><div className="w-1/2 bg-foreground" /></div>
              </section>
              <ol aria-label="Deployment steps" className="space-y-0.5">{STEPS.map((s, i) => <StepRow key={i} step={s} last={i === STEPS.length - 1} />)}</ol>
            </PanelBody>
          </Panel>
          <Panel>
            <PanelHeader title="Deploy targets" aside={<span className="inline-flex h-8 items-center rounded-md border border-border px-3 text-xs">Add target</span>} />
            <div className="divide-y divide-border-subtle text-xs">
              {TARGETS.map((t) => (
                <div key={t.name} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5">
                  <span className="w-32 shrink-0 font-mono text-sm">{t.name}</span>
                  <Badge className="h-5 px-1.5 text-[11px]">{t.runner}</Badge>
                  <span className="text-secondary">{t.scopes}</span>
                </div>
              ))}
            </div>
          </Panel>
          <Panel>
            <PanelHeader title="Deployments" aside={<span className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground"><Rocket className="size-3.5" strokeWidth={1.75} /> New deployment</span>} />
            <div className="divide-y divide-border-subtle text-xs">
              <div className="flex items-center gap-3 px-4 py-2 text-secondary">
                <span className="w-24 shrink-0">Status</span>
                <span className="w-12 shrink-0">Stage</span>
                <span className="hidden w-20 shrink-0 md:inline">Strategy</span>
                <span className="w-14 shrink-0">Version</span>
                <span className="hidden w-14 shrink-0 text-right md:inline">Duration</span>
                <span className="hidden w-20 shrink-0 lg:inline">By</span>
                <span className="ml-auto hidden md:inline">Started</span>
                <MoreHorizontal className="size-3.5 opacity-0" strokeWidth={1.75} aria-hidden />
              </div>
              {rows.map((r, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-2.5">
                  <span className="w-24 shrink-0">{r.status}</span>
                  <span className="w-12 shrink-0 font-mono">{r.stage}</span>
                  <span className="hidden w-20 shrink-0 md:inline"><Badge className="h-5 px-1.5 text-[11px]">{r.strategy}</Badge></span>
                  <span className="w-14 shrink-0 font-mono">{r.version}</span>
                  <span className="hidden w-14 shrink-0 text-right text-secondary md:inline">{r.duration}</span>
                  <span className="hidden w-20 shrink-0 truncate text-secondary lg:inline">{r.by}</span>
                  <span className="ml-auto hidden text-secondary md:inline">{r.when}</span>
                  <MoreHorizontal className="size-3.5 text-secondary" strokeWidth={1.75} aria-hidden />
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </Frame>
    </div>
  );
}

const SEVERITY: Record<string, string> = {
  Critical: "border-foreground bg-foreground font-semibold text-primary-foreground",
  High: "border-foreground font-semibold text-foreground",
  Medium: "border-border-hover text-foreground/80",
  Low: "border-border text-secondary",
};

const DOT: Record<string, string> = { Critical: "bg-foreground", High: "bg-foreground/70", Medium: "bg-foreground/45", Low: "bg-foreground/25" };

const FINDINGS = [
  { pkg: "starlette", version: "0.38.2", id: "GHSA-2c2j-9gv5-cj73", kind: "transitive", severity: "Critical", apps: "shop-api", running: "prod v1.4.2", prod: true, fix: "0.47.1", open: "3 days" },
  { pkg: "axios", version: "1.6.2", id: "GHSA-wf5p-g6vw-rhxx", kind: "direct", severity: "High", apps: "shop-web +1", running: "prod v2.1.0", prod: true, fix: "1.6.8", open: "6 days" },
  { pkg: "jinja2", version: "3.1.3", id: "GHSA-h5c8-rqwp-cp95", kind: "direct", severity: "Medium", apps: "billing-api", running: "main only", prod: false, fix: "3.1.5", open: "9 days" },
  { pkg: "word-wrap", version: "1.2.3", id: "GHSA-j8xg-fqg3-53r7", kind: "transitive", severity: "Low", apps: "shop-web", running: "main only", prod: false, fix: "none compatible", open: "2 weeks" },
];

const BY_APP = [
  { name: "shop-api", c: 1, h: 0, m: 1, l: 0, prod: "prod v1.4.2", scanned: "12 min ago" },
  { name: "shop-web", c: 0, h: 1, m: 0, l: 1, prod: "prod v2.1.0", scanned: "12 min ago" },
  { name: "billing-api", c: 0, h: 0, m: 2, l: 0, prod: "not deployed", scanned: "12 min ago" },
];

const WEEKS = [{ w: "Nov 3", o: 4, f: 1 }, { w: "Nov 10", o: 3, f: 2 }, { w: "Nov 17", o: 2, f: 4 }, { w: "Nov 24", o: 3, f: 3 }];

function Tile({ label, dot, children, strong }: { label: string; dot?: string; children: ReactNode; strong?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-1.5 rounded-lg border px-4 py-3.5", strong ? "border-border-hover bg-surface-selected" : "border-border bg-surface")}>
      <span className="flex items-center gap-2 text-xs uppercase tracking-wide text-secondary">{dot && <span aria-hidden className={cn("size-2 rounded-full", DOT[dot])} />}{label}</span>
      <span className="text-[28px] font-semibold leading-8 tabular-nums">{children}</span>
    </div>
  );
}

const Of = ({ value, total }: { value: number; total: number }) => <>{value} <span className="text-sm font-normal text-secondary">of {total}</span></>;

export function SecurityScreen() {
  const peak = 4;
  return (
    <Frame active="Projects" title="shop · Security" expanded>
      <header className="mb-4 flex flex-col gap-3 md:mb-6 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="text-[26px] font-semibold leading-8">shop</div>
          <p className="mt-1.5 text-[15px] text-secondary">Known vulnerabilities in the dependencies of every app in this project, on main and in what each scope runs.</p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden text-[13px] text-secondary sm:block">Last scan 12 min ago · OSV</span>
          <span className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-sm"><ClipboardCopy className="size-3.5" strokeWidth={1.75} />Copy fix prompt</span>
          <span className="inline-flex h-9 items-center rounded-md border border-border px-3 text-sm">Scan now</span>
        </div>
      </header>
      <Tabs label="Project" tabs={["Apps", "Security"]} active="Security" />
      <div className="flex flex-col gap-6">
        <section aria-label="Summary" className="grid grid-cols-2 gap-3 sm:grid-cols-4 2xl:grid-cols-7">
          <Tile label="Critical" dot="Critical">1</Tile>
          <Tile label="High" dot="High">1</Tile>
          <Tile label="Medium" dot="Medium">3</Tile>
          <Tile label="Low" dot="Low">1</Tile>
          <Tile label="In production" strong><Of value={2} total={6} /></Tile>
          <Tile label="Fix available"><Of value={5} total={6} /></Tile>
          <Tile label="Median time to fix">4<span className="text-sm font-normal text-secondary"> days</span></Tile>
        </section>
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <Panel>
            <PanelHeader title="Fix first" aside={
              <div role="group" aria-label="Filter" className="flex gap-1.5">
                {[["All", 6], ["In production", 2], ["Fix available", 5]].map(([l, n], i) => <span key={l} className={cn("inline-flex items-center whitespace-nowrap rounded-full border px-3 text-[13px]", i === 0 ? "border-foreground bg-foreground font-medium text-primary-foreground" : "border-border text-secondary")}>{l} · {n}</span>)}
              </div>
            } />
            <div className="divide-y divide-border-subtle text-sm">
              <div className="hidden items-center gap-3 px-4 py-2 text-xs text-secondary md:flex">
                <span className="min-w-0 flex-1">Vulnerability</span><span className="w-16">Severity</span><span className="w-24">Running in</span><span className="hidden w-24 lg:inline">Fix</span><span className="w-14 text-right">Open</span>
              </div>
              {FINDINGS.map((f, i) => (
                <div key={f.id} className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3", i === 0 && "bg-surface-selected")}>
                  <span className="min-w-0 flex-1 basis-48">
                    <span className="block truncate font-medium"><span className="mr-2 font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>{f.pkg} <span className="font-normal text-secondary">{f.version}</span></span>
                    <span className="block truncate font-mono text-xs text-secondary">{f.id} · {f.kind}</span>
                  </span>
                  <span className="w-16"><Badge className={SEVERITY[f.severity]}>{f.severity}</Badge></span>
                  <span className="w-24"><Badge tone={f.prod ? "inverse" : "neutral"} className="max-w-full truncate">{f.running}</Badge></span>
                  <span className={cn("hidden w-24 truncate font-mono text-xs lg:inline", f.fix.startsWith("none") && "text-muted-foreground")}>{f.fix}</span>
                  <span className="hidden w-14 text-right text-secondary md:inline">{f.open}</span>
                </div>
              ))}
            </div>
          </Panel>
          <aside aria-label="Vulnerability detail" className="flex min-w-0 flex-col gap-4 rounded-lg border border-border bg-surface p-4">
            <div className="flex flex-col gap-1.5">
              <Badge className={cn("self-start", SEVERITY.Critical)}>Critical</Badge>
              <div className="text-lg font-semibold leading-6">starlette <span className="font-normal text-secondary">0.38.2</span></div>
              <span className="break-all font-mono text-xs text-secondary">GHSA-2c2j-9gv5-cj73 · CVSS 9.1</span>
            </div>
            <p className="text-sm text-foreground/90">Crafted multipart requests exhaust the worker.</p>
            <section className="flex flex-col gap-2">
              <h3 className="text-xs uppercase tracking-wide text-secondary">Where it is</h3>
              <div className="flex flex-wrap justify-between gap-x-3 rounded-md border border-border bg-background px-2.5 py-2 text-sm"><span className="font-medium">shop-api</span><span className="font-mono text-xs text-secondary">main · prod v1.4.2</span></div>
            </section>
            <section className="flex flex-col gap-1.5">
              <h3 className="text-xs uppercase tracking-wide text-secondary">Dependency path</h3>
              <code className="whitespace-pre-wrap rounded-md border border-border bg-background px-2.5 py-2 font-mono text-xs text-foreground/90">{"fastapi 0.115.0\n└─ starlette 0.38.2"}</code>
            </section>
            <section className="flex flex-col gap-1.5">
              <h3 className="text-xs uppercase tracking-wide text-secondary">Fix</h3>
              <p className="text-sm text-foreground/90">Upgrade to <span className="font-mono">0.47.1</span>.</p>
            </section>
            <section className="flex flex-col gap-2">
              <h3 className="text-xs uppercase tracking-wide text-secondary">Lifecycle</h3>
              <ol aria-label="Lifecycle" className="flex flex-wrap items-center gap-1.5 text-xs">
                {["Open", "Fix merged", "Released", "Fixed"].map((l, i) => (
                  <Fragment key={l}>
                    {i > 0 && <span aria-hidden className="text-muted-foreground">→</span>}
                    <li className={cn("rounded-full border px-2 py-0.5", i === 0 ? "border-foreground bg-foreground font-medium text-primary-foreground" : "border-border text-secondary")}>{l}</li>
                  </Fragment>
                ))}
              </ol>
              <p className="text-xs text-secondary">Fixed only once a release with the fix is deployed.</p>
            </section>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground"><GitPullRequest className="size-3.5" strokeWidth={1.75} />Open fix PR</span>
              <span className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-sm"><ClipboardCopy className="size-3.5" strokeWidth={1.75} />Copy fix prompt</span>
              <span className="inline-flex h-9 items-center rounded-md border border-border px-3 text-sm">Accept risk…</span>
            </div>
          </aside>
        </div>
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <Panel>
            <PanelHeader title="By app" aside={<span className="text-[13px] text-secondary">3 apps</span>} />
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm" aria-label="Vulnerabilities by app">
                <thead><tr className="text-left text-xs text-secondary"><th scope="col" className="px-4 py-2 font-normal">App</th>{["Critical", "High", "Medium", "Low"].map((h) => <th key={h} scope="col" className="px-2 py-2 text-right font-normal">{h}</th>)}<th scope="col" className="px-4 py-2 font-normal">Production</th></tr></thead>
                <tbody className="divide-y divide-border-subtle">
                  {BY_APP.map((a) => (
                    <tr key={a.name} className="h-12">
                      <td className="px-4"><span className="block truncate font-medium">{a.name}</span><span className="block text-xs text-muted-foreground">Scanned {a.scanned}</span></td>
                      {[a.c, a.h, a.m, a.l].map((n, i) => <td key={i} className={cn("px-2 text-right font-mono", n > 0 ? "font-semibold" : "text-muted-foreground/60")}>{n}</td>)}
                      <td className="px-4 font-mono text-xs">{a.prod === "not deployed" ? <span className="text-muted-foreground">not deployed</span> : a.prod}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
          <Panel>
            <PanelHeader title="Last 4 weeks" aside={<span className="text-xs text-secondary">opened · fixed</span>} />
            <PanelBody className="flex flex-col gap-3.5">
              <div role="img" aria-label={`Opened versus fixed vulnerabilities per week. ${WEEKS.map((w) => `Week of ${w.w}: ${w.o} opened, ${w.f} fixed`).join(". ")}.`} className="grid grid-cols-4 items-end gap-3">
                {WEEKS.map((w) => (
                  <div key={w.w} className="flex flex-col items-center gap-1.5">
                    <div className="flex h-[110px] items-end gap-1">
                      <div className="flex flex-col items-center justify-end gap-0.5"><span className="text-[11px] tabular-nums text-secondary">{w.o}</span><div className="w-3.5 rounded-t-[3px] bg-foreground" style={{ height: Math.round((w.o / peak) * 80) }} /></div>
                      <div className="flex flex-col items-center justify-end gap-0.5"><span className="text-[11px] tabular-nums text-secondary">{w.f}</span><div className="w-3.5 rounded-t-[3px] border border-border-hover bg-surface-hover" style={{ height: Math.round((w.f / peak) * 80) }} /></div>
                    </div>
                    <span className="text-[11px] text-secondary">{w.w}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-4 text-xs text-secondary">
                <span className="inline-flex items-center gap-1.5"><span aria-hidden className="size-2.5 rounded-sm bg-foreground" />Opened</span>
                <span className="inline-flex items-center gap-1.5"><span aria-hidden className="size-2.5 rounded-sm border border-border-hover bg-surface-hover" />Fixed</span>
              </div>
            </PanelBody>
          </Panel>
        </div>
      </div>
    </Frame>
  );
}

export function ProjectsScreen() {
  const projects = [
    { name: "shop", apps: 6, team: "Platform", when: "28 min ago" },
    { name: "billing", apps: 4, team: "Payments", when: "1 hour ago" },
    { name: "mobile", apps: 2, team: "Apps", when: "2 hours ago" },
  ];
  return (
    <Frame active="Projects" title="Projects">
      <div className="mb-4 text-[26px] font-semibold leading-8">Projects</div>
      <div className="grid grid-cols-1 gap-3">
        {projects.map((p) => (
          <div key={p.name} className="rounded-xl border border-border bg-surface p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-[#303030]"><FolderGit2 className="size-5 text-secondary" strokeWidth={1.5} /></div>
              <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">{p.name}</div><div className="truncate font-mono text-xs text-secondary">{p.name}</div></div>
              <div className="hidden items-center gap-4 whitespace-nowrap text-xs text-secondary sm:flex">
                <span className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-status-ok" />Active</span>
                <span className="flex items-center gap-1.5"><Layers className="size-3.5" strokeWidth={1.75} />{p.apps} apps</span>
                <span className="flex items-center gap-1.5"><Users className="size-3.5" strokeWidth={1.75} />{p.team}</span>
                <span>Updated {p.when}</span>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-secondary" strokeWidth={1.75} />
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 whitespace-nowrap text-xs text-secondary sm:hidden">
              <span className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-status-ok" />Active</span>
              <span className="flex items-center gap-1.5"><Layers className="size-3.5" strokeWidth={1.75} />{p.apps} apps</span>
              <span className="flex items-center gap-1.5"><Users className="size-3.5" strokeWidth={1.75} />{p.team}</span>
              <span>Updated {p.when}</span>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function ReleasesScreen() {
  const field = "flex h-9 items-center gap-2 rounded-md border border-border bg-background px-3 font-mono text-xs";
  return (
    <Frame active="Projects" title="shop-api · New release" panel={<AppPanel project="shop" app="shop-api" active="Releases" />}>
      <Panel>
        <PanelHeader title="Create release" aside={<Badge tone="ok">Stable</Badge>} />
        <PanelBody className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="space-y-3 md:border-r md:border-border-subtle md:pr-4">
            <div><div className="mb-1 text-xs text-secondary">Component</div><div className={field}><Layers className="size-3.5 text-secondary" strokeWidth={1.75} />shop-api<span className="text-secondary">root</span><ChevronDown className="ml-auto size-3.5 text-secondary" strokeWidth={1.75} /></div></div>
            <div><div className="mb-1 text-xs text-secondary">Branch</div><div className={field}><GitBranch className="size-3.5 text-secondary" strokeWidth={1.75} />main<ChevronDown className="ml-auto size-3.5 text-secondary" strokeWidth={1.75} /></div></div>
            <div>
              <div className="mb-1 text-xs text-secondary">Version</div>
              <div className="flex items-center gap-3">
                <div className="inline-flex h-8 overflow-hidden rounded-md border border-border text-xs"><span className="bg-surface-selected px-3 leading-8">Patch</span><span className="px-3 leading-8 text-secondary">Minor</span><span className="px-3 leading-8 text-secondary">Major</span></div>
                <span className="font-mono text-xs text-secondary">0.0.1</span><span className="text-secondary">→</span><span className="font-mono text-sm font-semibold">0.0.2</span>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div><div className="mb-1 text-xs text-secondary">Name</div><div className="h-9 rounded-md border border-border bg-background px-3 text-xs leading-9">Release 0.0.2</div></div>
            <div><div className="mb-1 text-xs text-secondary">Notes (optional)</div><div className="h-14 rounded-md border border-border bg-background px-3 py-2 font-mono text-xs text-muted-foreground">What changed, in your words…</div></div>
          </div>
        </PanelBody>
      </Panel>
    </Frame>
  );
}

const INTEGRATIONS = [
  { name: "GitHub", text: "Repositories, pull requests and releases.", state: "Connected", tone: "success" },
  { name: "AWS", text: "Deploy role assumed through OIDC. No stored keys.", state: "Connected", tone: "success" },
  { name: "Dokploy", text: "Deploy to your own Dokploy instance.", state: "Error", tone: "danger" },
  { name: "Jenkins", text: "Dispatch deploys to a Jenkins job.", state: "Not authorized for this organization", tone: "danger" },
] as const;

export function ConnectScreen() {
  return (
    <Frame active="Connect" title="Connect">
      <div className="text-[26px] font-semibold leading-8">Connect</div>
      <p className="mb-5 mt-1.5 text-[15px] text-secondary">The services this organization deploys with, and whether each connection works right now.</p>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {INTEGRATIONS.map((i) => (
          <Panel key={i.name}>
            <PanelHeader title={i.name} aside={<Badge tone={i.tone} className="max-w-[16rem] truncate">{i.state}</Badge>} />
            <PanelBody className="space-y-3 text-sm">
              <p className="text-secondary">{i.text}</p>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-muted-foreground">Checked 2 min ago</span>
                <span className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-xs"><RefreshCw className="size-3.5" strokeWidth={1.75} />Test</span>
              </div>
            </PanelBody>
          </Panel>
        ))}
      </div>
    </Frame>
  );
}

const INSTALL_STEPS = [
  { title: "Choose apps", hint: "3 selected" },
  { title: "Settings", hint: "type, language, CI" },
  { title: "Review plans", hint: "3 plans" },
  { title: "Open pull requests", hint: "nothing merges by itself" },
];

const INSTALL_APPS = [
  { name: "shop-api", type: "Web application", language: "python", ci: "github" },
  { name: "shop-web", type: "Web application", language: "node", ci: "github" },
  { name: "ledger", type: "Worker", language: "kotlin", ci: "jenkins" },
];

export function AdoptionScreen() {
  const select = "flex h-9 items-center justify-between gap-2 rounded-md border border-border bg-background px-3 text-xs";
  return (
    <Frame active="Projects" title="shop · Install" expanded>
      <div className="text-[26px] font-semibold leading-8">shop</div>
      <p className="mb-5 mt-1.5 text-[15px] text-secondary">Bring existing repositories onto the platform. Nothing changes until you open the pull requests.</p>
      <nav aria-label="Install steps" className="mb-5">
        <ol className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {INSTALL_STEPS.map((s, i) => (
            <li key={s.title} aria-current={i === 1 ? "step" : undefined} className="flex items-center gap-2.5">
              <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-medium", i < 1 ? "border-foreground bg-foreground text-primary-foreground" : i === 1 ? "border-foreground text-foreground" : "border-border text-muted-foreground")}>{i < 1 ? <Check className="size-3.5" strokeWidth={3} /> : i + 1}</span>
              <span className="min-w-0"><span className={cn("block truncate text-sm", i === 1 ? "font-medium" : "text-secondary")}>{s.title}</span><span className="block truncate text-xs text-muted-foreground">{s.hint}</span></span>
            </li>
          ))}
        </ol>
      </nav>
      <Panel>
        <PanelHeader title="Settings per app" aside={<span className="hidden text-xs text-secondary md:block">Detected from each repository</span>} />
        <ul className="divide-y divide-border">
          {INSTALL_APPS.map((a) => (
            <li key={a.name} className="grid gap-3 px-4 py-3 md:grid-cols-[minmax(0,1fr)_repeat(3,minmax(0,11rem))] md:items-center">
              <span className="truncate text-sm font-medium">{a.name}</span>
              {[a.type, a.language, a.ci].map((v) => <div key={v} className={select}><span className="truncate">{v}</span><ChevronDown className="size-3.5 text-secondary" strokeWidth={1.75} /></div>)}
            </li>
          ))}
        </ul>
        <div className="flex justify-end gap-2 border-t border-border px-4 py-3">
          <span className="inline-flex h-9 items-center rounded-md border border-border px-3 text-sm">Back</span>
          <span className="inline-flex h-9 items-center rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground">Preview plans</span>
        </div>
      </Panel>
    </Frame>
  );
}
