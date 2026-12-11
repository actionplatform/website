import { AlertCircle, Bot, ChevronLeft, ChevronRight, CircleCheck, RefreshCw, ShieldCheck, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/panel";
import { cn } from "@/lib/utils";
import { AppHeader, AppPanel, Frame, PageTitle, Tabs } from "./chrome";

type Tone = "success" | "danger" | "warning" | "info" | "neutral";

function Dot() {
  return <span aria-hidden className="size-[3px] rounded-full bg-muted-foreground" />;
}

const REQUESTS: { title: string; kind: string; summary: string; requester: string; agent?: boolean; when: string; progress?: string; turn?: boolean; status: string; tone: Tone }[] = [
  { title: "shop-api 1.4.3 to prod", kind: "Deploy", summary: "prod, critical", requester: "Ana", when: "12 min ago", progress: "0 of 1 approvals", turn: true, status: "Pending", tone: "info" },
  { title: "billing-api 0.9.0 from main", kind: "Release", summary: "minor", requester: "Claude Code", agent: true, when: "1 hour ago", progress: "0 of 1 approvals", turn: true, status: "Pending", tone: "info" },
  { title: "Merge #214 into main", kind: "Merge", summary: "shop-api", requester: "Bruno", when: "3 hours ago", progress: "1 of 2 approvals", status: "Pending", tone: "info" },
  { title: "Add Carla to Platform", kind: "Team membership", summary: "developer", requester: "Fernando", when: "yesterday", progress: "0 of 1 approvals", status: "Pending", tone: "info" },
];

export function ApprovalsScreen() {
  return (
    <Frame active="Approvals" title="Approvals">
      <PageTitle title="Approvals" description="Requests on your teams' projects: the ones you may decide and the ones you made. Each goes to the team roles its policy names." />
      <nav aria-label="Requests" className="mb-5 border-b border-border">
        <ul className="flex gap-1">
          {[{ label: "Pending", count: 4 }, { label: "History", count: 27 }].map((t, i) => (
            <li key={t.label} aria-current={i === 0 ? "page" : undefined} className={cn("-mb-px flex h-11 items-center gap-2 border-b-2 px-3 text-sm", i === 0 ? "border-foreground text-foreground" : "border-transparent text-secondary")}>
              {t.label}<span className="font-mono text-xs text-secondary">{t.count}</span>
            </li>
          ))}
        </ul>
      </nav>
      <ul aria-label="Pending requests" className="divide-y divide-border-subtle overflow-hidden rounded-lg border border-border">
        {REQUESTS.map((r) => (
          <li key={r.title} className="flex items-center gap-3 bg-background px-4 py-3.5">
            <span className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="truncate text-sm font-medium">{r.title}</span>
              <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-secondary">
                <span>{r.kind}</span><Dot /><span>{r.summary}</span><Dot />
                <span className="inline-flex items-center gap-1">{r.agent && <Bot aria-hidden className="size-3.5" strokeWidth={1.75} />}{r.requester}</span><Dot />
                <span>{r.when}</span><Dot /><span>{r.progress}</span>
              </span>
            </span>
            {r.turn && <Badge tone="inverse" className="hidden sm:inline-flex">Your turn</Badge>}
            <Badge tone={r.tone}>{r.status}</Badge>
            <ChevronRight aria-hidden className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <dt className="text-secondary">{label}</dt>
      <dd className="min-w-0 [overflow-wrap:anywhere]">{children}</dd>
    </>
  );
}

const CHECKS = [
  { id: "ci.green", ok: true, detail: "CI passed" },
  { id: "security.runtime", ok: true, detail: "No critical finding in production" },
  { id: "db.migrations", ok: false, detail: "Has database migrations", fix: "Run them before the traffic shifts" },
];

export function ApprovalDetailScreen() {
  return (
    <Frame active="Approvals" title="Approval · shop-api 1.4.3 to prod">
      <PageTitle title="Approval" description="A hotfix deploy waiting on a decision during a freeze." />
      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="flex min-w-0 flex-col gap-4">
          <Panel>
            <PanelBody className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2"><span className="text-xs text-secondary">Deploy</span><Badge tone="info">Pending</Badge></div>
                <div className="text-lg font-semibold">shop-api 1.4.3 to prod</div>
                <p className="text-sm text-secondary">On approval the deploy runs for real, exactly the release and the commit shown here.</p>
              </div>
              <dl className="grid grid-cols-[minmax(96px,140px)_minmax(0,1fr)] gap-x-4 gap-y-2.5 text-sm">
                <Row label="Project">shop<span className="text-secondary">, team Platform</span></Row>
                <Row label="App">shop-api</Row>
                <Row label="Scope"><span className="font-mono">prod</span><span className="text-secondary">, critical</span></Row>
                <Row label="Tag"><span className="font-mono">v1.4.3</span></Row>
                <Row label="Commit"><span className="font-mono">9b2e41c</span></Row>
                <Row label="Hotfix reason">Checkout answers 500 on empty carts</Row>
                <Row label="Live now"><span className="font-mono">1.4.2</span></Row>
                <Row label="Requested by">Ana</Row>
                <Row label="Requested">12 minutes ago</Row>
                <Row label="Expires">in 23 hours</Row>
                <Row label="Policy">Deploy to critical scopes: 1 approval from a maintainer</Row>
              </dl>
            </PanelBody>
          </Panel>
          <Panel>
            <PanelHeader title="Readiness" aside={<Badge tone="success">Ready</Badge>} />
            <PanelBody className="text-sm">
              <ul className="space-y-2">
                {CHECKS.map((c) => (
                  <li key={c.id} className="flex gap-2.5 leading-5">
                    {c.ok ? <CircleCheck role="img" aria-label="Passed" className="mt-0.5 size-4 shrink-0 text-status-ok" strokeWidth={2} /> : <TriangleAlert role="img" aria-label="Warning" className="mt-0.5 size-4 shrink-0 text-status-warn" strokeWidth={2} />}
                    <span className="min-w-0"><span className="font-mono text-xs">{c.id}</span><span className="text-secondary">: {c.detail}</span>{c.fix && <span className="block text-xs text-muted-foreground">{c.fix}</span>}</span>
                  </li>
                ))}
              </ul>
            </PanelBody>
          </Panel>
          <Panel>
            <PanelHeader title="Dry run" />
            <PanelBody className="text-sm">
              <div className="flex flex-wrap items-center gap-2"><Badge tone="success">Passed</Badge><span className="font-medium">prod-lambda</span><span className="font-mono text-xs text-secondary">1.4.3</span></div>
            </PanelBody>
          </Panel>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <Panel>
            <PanelHeader title="Decision" aside={<span className="text-xs text-secondary">0 of 1 approvals</span>} />
            <PanelBody className="space-y-3 text-sm">
              <div><div className="mb-1 text-xs text-secondary">Note</div><div className="h-20 rounded-md border border-border bg-background px-3 py-2 text-muted-foreground">Optional</div></div>
              <div className="flex gap-2"><span className="inline-flex h-9 items-center rounded-md bg-primary px-4 font-medium text-primary-foreground">Approve</span><span className="inline-flex h-9 items-center rounded-md border border-border px-4 font-medium">Reject</span></div>
            </PanelBody>
          </Panel>
          <Panel>
            <PanelHeader title="Approvers" />
            <ul className="divide-y divide-border-subtle">
              {[{ name: "Bruno", rules: "team role maintainer", badge: "No answer" }, { name: "Fernando", rules: "team role maintainer", badge: "No answer" }].map((a) => (
                <li key={a.name} className="flex items-start gap-3 px-4 py-3">
                  <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{a.name}</span><span className="block text-xs text-secondary">{a.rules}</span></span>
                  <Badge>{a.badge}</Badge>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel>
            <PanelHeader title="Decisions" />
            <PanelBody className="text-sm text-secondary">Nobody has decided yet.</PanelBody>
          </Panel>
        </div>
      </div>
    </Frame>
  );
}

type Cell = { day: number; out?: boolean; freeze?: string; deploys?: number; held?: boolean; today?: boolean; selected?: boolean };

const WEEK = (days: number[], extra: Record<number, Partial<Cell>> = {}): Cell[] => days.map((day) => ({ day, ...extra[day] }));

const GRID: Cell[] = [
  ...WEEK([30, 1, 2, 3, 4, 5, 6], { 30: { out: true } }),
  ...WEEK([7, 8, 9, 10, 11, 12, 13], { 8: { deploys: 2 }, 10: { deploys: 1 }, 11: { today: true, selected: true, deploys: 3 } }),
  ...WEEK([14, 15, 16, 17, 18, 19, 20], { 14: { freeze: "Billing close · from 08:00" }, 15: { freeze: "Billing close · until 20:00" }, 16: { deploys: 1 }, 18: { freeze: "Year-end freeze · from 18:00" }, 19: { freeze: "Year-end freeze · all day" }, 20: { freeze: "Year-end freeze · all day" } }),
  ...WEEK([21, 22, 23, 24, 25, 26, 27], { 21: { freeze: "Year-end freeze · until 09:00" } }),
  ...WEEK([28, 29, 30, 31, 1, 2, 3], { 1: { out: true }, 2: { out: true }, 3: { out: true } }),
];

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const BAR = ["bg-status-run", "bg-status-warn", "bg-status-ok"];

export function CalendarScreen() {
  return (
    <Frame active="Calendar" title="Calendar">
      <PageTitle title="Calendar" description="Production deploys that happened and the freeze windows that hold them, in America/Sao_Paulo." />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1">
          <span className="flex size-8 items-center justify-center rounded-md border border-border"><ChevronLeft className="size-4" aria-hidden /></span>
          <span className="min-w-[132px] text-center text-sm font-semibold">December 2026</span>
          <span className="flex size-8 items-center justify-center rounded-md border border-border"><ChevronRight className="size-4" aria-hidden /></span>
        </div>
        <span className="inline-flex h-8 items-center rounded-md border border-border px-3 text-sm font-medium">Today</span>
        <span className="inline-flex h-8 w-48 items-center rounded-md border border-border px-3 text-sm">All apps</span>
        <span className="ml-auto inline-flex h-8 items-center rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground">New freeze</span>
      </div>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(300px,32%)] xl:items-start">
        <div className="min-w-0 space-y-2">
          <section aria-label="December 2026" className="overflow-hidden rounded-lg border border-border">
            <div className="overflow-x-auto">
              <div className="min-w-[560px]">
                <div className="grid grid-cols-7 border-b border-border-subtle bg-surface">{WEEKDAYS.map((w) => <div key={w} className="px-2 py-1.5 text-xs text-secondary">{w}</div>)}</div>
                <div className="grid grid-cols-7">
                  {GRID.map((c, i) => (
                    <div key={i} className={cn("flex min-h-[76px] min-w-0 flex-col gap-1 border-b border-r border-border-subtle p-1.5", c.selected ? "bg-surface-selected ring-1 ring-inset ring-foreground" : c.out ? "bg-sidebar opacity-50" : "bg-background")}>
                      <span className={cn("flex h-5 items-center text-xs font-medium", c.today && "w-5 justify-center rounded-full bg-primary font-semibold text-primary-foreground", c.out && "text-muted-foreground")}>{c.day}</span>
                      {c.freeze && <span className="block truncate rounded border border-status-bad/40 bg-status-bad/10 px-1 py-px text-[11px] leading-tight text-status-bad">{c.freeze}</span>}
                      {c.deploys && <span className="flex items-center gap-1"><span aria-hidden className={cn("h-1.5 rounded-sm", BAR[i % 3])} style={{ width: `${Math.max(12, c.deploys * 30)}%` }} /><span className="font-mono text-[10px] text-secondary">{c.deploys}</span></span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-secondary">
            <span className="flex items-center gap-1.5"><span aria-hidden className="size-2.5 rounded-sm border border-status-bad/60 bg-status-bad/15" />Freeze</span>
            <span className="text-muted-foreground">Times in America/Sao_Paulo</span>
          </p>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <Panel>
            <PanelHeader title="Friday, 11 December" />
            <PanelBody className="space-y-3 text-sm">
              <ul className="divide-y divide-border-subtle">
                {[{ app: "shop-api", n: 2, v: "1.4.2", c: "bg-status-run" }, { app: "shop-web", n: 1, v: "2.1.0", c: "bg-status-warn" }].map((r) => (
                  <li key={r.app} className="flex items-center gap-2.5 py-2.5">
                    <span aria-hidden className={cn("size-2.5 shrink-0 rounded-sm", r.c)} />
                    <span className="min-w-0 flex-1"><span className="block truncate font-medium">{r.app}</span><span className="block text-xs text-secondary">{r.n} deploy{r.n === 1 ? "" : "s"} · last <span className="font-mono">{r.v}</span></span></span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground">From the deployment records: deploys that shipped to a scope of criticality high or critical.</p>
            </PanelBody>
          </Panel>
          <Panel>
            <PanelHeader title="Freezes" />
            <ul className="divide-y divide-border-subtle">
              <li className="flex items-center gap-3 px-4 py-3">
                <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">Year-end freeze</span><span className="block text-xs text-secondary">Fri 18 Dec 18:00 → Mon 21 Dec 09:00</span><span className="block text-xs text-muted-foreground">high, critical scopes · every app · every project</span></span>
                <span role="img" aria-label="Freeze Year-end freeze on" className="flex h-5 w-9 shrink-0 items-center rounded-full bg-primary p-0.5"><span className="ml-auto size-4 rounded-full bg-primary-foreground" /></span>
              </li>
              <li className="flex items-center gap-3 px-4 py-3">
                <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">Billing close</span><span className="block text-xs text-secondary">Mon 14 Dec 08:00 → Tue 15 Dec 20:00</span><span className="block text-xs text-muted-foreground">critical scopes · every app · billing</span></span>
                <span role="img" aria-label="Freeze Billing close on" className="flex h-5 w-9 shrink-0 items-center rounded-full bg-primary p-0.5"><span className="ml-auto size-4 rounded-full bg-primary-foreground" /></span>
              </li>
            </ul>
            <p className="border-t border-border-subtle px-4 py-3 text-xs leading-5 text-secondary">During a freeze a deploy to a scope it holds is refused. A hotfix release still goes out: it waits for an approval first.</p>
          </Panel>
        </div>
      </div>
    </Frame>
  );
}

const RULES: { label: string; mode: "native" | "check" | "inactive"; detail: string }[] = [
  { label: "Direct push blocked", mode: "native", detail: "ruleset pull_request" },
  { label: "Force push blocked", mode: "native", detail: "ruleset non_fast_forward" },
  { label: "Deletion blocked", mode: "native", detail: "ruleset deletion" },
  { label: "Pull request required", mode: "native", detail: "ruleset pull_request" },
  { label: "Required checks", mode: "native", detail: "ruleset required_status_checks" },
  { label: "Branch names", mode: "check", detail: "the required gitflow check" },
  { label: "Conventional Commits", mode: "check", detail: "the required conventional-commit check" },
  { label: "Release branches", mode: "native", detail: "ruleset on release/**" },
  { label: "Branch deletion", mode: "inactive", detail: "no ruleset blocks deleting other branches" },
];

const MODE: Record<string, { label: string; tone: Tone }> = { native: { label: "Enforced by the host", tone: "success" }, check: { label: "Required check", tone: "info" }, inactive: { label: "Not active", tone: "warning" } };

function Segmented({ label, options, active }: { label: string; options: { label: string; hint?: string }[]; active: number }) {
  return (
    <div role="img" aria-label={`${label}: ${options[active].label}`} className="grid h-[42px] w-full overflow-hidden rounded-[7px] border border-border" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
      {options.map((o, i) => (
        <span key={o.label} className={cn("flex flex-col items-center justify-center px-3 text-sm leading-tight", i === active ? "bg-surface-selected text-foreground" : "text-secondary")}>
          <span>{o.label}</span>
          {o.hint && <span className={cn("font-mono text-[11px]", i === active ? "text-secondary" : "text-muted-foreground")}>{o.hint}</span>}
        </span>
      ))}
    </div>
  );
}

export function ProtectionScreen() {
  return (
    <Frame active="Projects" title="shop-api · Settings · Branch protection" panel={<AppPanel project="shop" app="shop-api" active="Settings" />}>
      <AppHeader project="shop" app="shop-api" labels={["python", "fastapi", "web"]} />
      <Tabs label="App settings" tabs={["Git", "Deploy", "CI", "Danger zone"]} active="Git" />
      <Panel>
        <PanelHeader
          title={<><ShieldCheck className="size-4 text-secondary" strokeWidth={1.75} aria-hidden /> Branch protection</>}
          description="Git-flow enforced by the code host itself: no direct push, force push or deletion on the protected branches, merges only through a pull request whose checks pass. Each rule below says whether the host enforces it, and who may still push."
          aside={<Badge tone="warning">Partly active</Badge>}
        />
        <PanelBody className="space-y-4 text-sm">
          <div className="space-y-1.5">
            <div className="text-xs text-secondary">Enforce on the code host</div>
            <Segmented label="Enforce branch protection" options={[{ label: "Organization default", hint: "on" }, { label: "On" }, { label: "Off" }]} active={1} />
            <div className="flex flex-wrap items-center gap-1.5 text-[13px] text-secondary">
              <span>9 rules</span>
              {["6 active on GitHub", "2 via required checks", "1 off"].map((t) => <span key={t} className="rounded-md border border-border px-2 py-0.5">{t}</span>)}
            </div>
          </div>
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div><dt className="text-xs text-secondary">Protected branches</dt><dd className="mt-0.5 font-mono">main, develop</dd></div>
            <div><dt className="text-xs text-secondary">Required checks</dt><dd className="mt-0.5 truncate font-mono">gitflow, conventional-commit, ci</dd></div>
            <div><dt className="text-xs text-secondary">May push</dt><dd className="mt-0.5 truncate">the platform&apos;s GitHub App</dd></div>
          </dl>
          <div className="-mx-4 overflow-x-auto border-y border-border-subtle">
            <table aria-label="Rules on the code host" className="w-full min-w-[480px] text-sm">
              <thead><tr className="text-left text-xs text-secondary"><th scope="col" className="h-9 px-4 font-medium">Rule</th><th scope="col" className="h-9 px-3 font-medium">State</th><th scope="col" className="hidden h-9 px-4 font-medium md:table-cell">Detail</th></tr></thead>
              <tbody className="divide-y divide-border-subtle border-t border-border-subtle">
                {RULES.map((r) => (
                  <tr key={r.label}>
                    <td className="whitespace-nowrap px-4 py-2">{r.label}</td>
                    <td className="px-3 py-2"><Badge tone={MODE[r.mode].tone} className="whitespace-nowrap">{MODE[r.mode].label}</Badge></td>
                    <td className="hidden px-4 py-2 text-secondary md:table-cell">{r.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-8 items-center rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground">Apply now</span>
            <span className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-sm font-medium"><RefreshCw className="size-3.5" strokeWidth={1.75} aria-hidden /> Check host</span>
            <span className="text-[13px] text-secondary">Checked 6 min ago · applied 2 days ago</span>
          </div>
        </PanelBody>
      </Panel>
    </Frame>
  );
}

export function ProtectionDefaultScreen() {
  return (
    <Frame active="Settings" title="Settings · General">
      <PageTitle title="Settings" description="The organization itself: its name, the identity commits are made with, the git-flow rules, AI and, for owners, how the platform runs its jobs." />
      <Tabs label="Settings" tabs={["General", "Git rules", "AI", "Status"]} active="General" />
      <Panel>
        <PanelHeader
          title={<><ShieldCheck className="size-4 text-secondary" strokeWidth={1.75} aria-hidden /> Branch protection default</>}
          description="Whether the code host enforces git-flow for apps whose own setting is Default. New apps created here are switched on; existing apps follow this default until they say otherwise."
        />
        <PanelBody className="space-y-2 text-sm">
          <div className="max-w-xs"><Segmented label="Branch protection default" options={[{ label: "On" }, { label: "Off" }]} active={0} /></div>
          <p className="flex items-start gap-2 text-[13px] text-secondary"><AlertCircle className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.75} aria-hidden />Turning enforcement off needs a maintainer, an admin or an owner.</p>
        </PanelBody>
      </Panel>
    </Frame>
  );
}

