import type { ReactNode } from "react";
import { Panel, PanelHeader } from "@/components/ui/panel";
import { cn } from "@/lib/utils";
import { Frame } from "./chrome";

type PillTone = "bad" | "warn" | "ok" | "neutral" | "run";

function Pill({ children, tone }: { children: ReactNode; tone: PillTone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium",
        tone === "bad" && "border-status-bad/30 text-status-bad",
        tone === "warn" && "border-status-warn/30 text-status-warn",
        tone === "ok" && "border-status-ok/30 text-status-ok",
        tone === "run" && "border-status-run/30 text-status-run",
        tone === "neutral" && "border-border text-secondary",
      )}
    >
      {children}
    </span>
  );
}

function Section({ title, description, aside, children, className }: { title: string; description?: string; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <Panel className={cn("rounded-[10px]", className)}>
      <PanelHeader className="px-5" title={<span className="text-[15px]">{title}</span>} description={description} aside={aside} />
      {children}
    </Panel>
  );
}

function Header({ tab }: { tab: string }) {
  return (
    <div className="mb-6 space-y-4">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="text-[28px] font-semibold leading-9 md:text-[34px] md:leading-[42px]">Dashboard</div>
          <p className="mt-1 truncate text-[17px] text-secondary">Welcome back, Fernando</p>
        </div>
        <div role="group" aria-label="Period" className="inline-flex shrink-0 self-start rounded-[7px] border border-border p-0.5">
          {[7, 30, 90].map((p) => <span key={p} className={cn("flex h-8 items-center rounded-[5px] px-3 text-[13px]", p === 30 ? "bg-surface-selected font-medium text-foreground" : "text-secondary")}>{p} days</span>)}
        </div>
      </header>
      <nav aria-label="Dashboard" className="overflow-x-auto border-b border-border">
        <ul className="flex gap-1">
          {["Today", "Overview", "Delivery", "Risk"].map((t) => <li key={t} className={cn("-mb-px flex h-11 shrink-0 items-center whitespace-nowrap border-b-2 px-3 text-sm", t === tab ? "border-foreground text-foreground" : "border-transparent text-secondary")}>{t}</li>)}
        </ul>
      </nav>
    </div>
  );
}

const KPIS = [
  { label: "Production deploys", value: "64", delta: "+12", tone: "good", hint: "vs the previous 30 days" },
  { label: "Change failure rate", value: "6%", delta: "−3 pp", tone: "good", hint: "Failed or rolled-back deploys" },
  { label: "Lead time (median)", value: "1.8 days", delta: "−0.6 days", tone: "good", hint: "First commit to prod" },
  { label: "Time to restore", value: "42 min", delta: "+9 min", tone: "bad", hint: "Failed prod deploy to the next good one" },
  { label: "Open critical and high vulns", value: "3", delta: "−2", tone: "good", hint: "Runtime, in prod" },
  { label: "Apps on the platform", value: "14 of 17", delta: "+2", tone: "neutral", hint: "With platform.toml" },
] as const;

const TONES = { good: "text-status-ok", bad: "text-status-bad", neutral: "text-secondary" } as const;

const WEEKLY = [[11, 1], [13, 0], [9, 2], [15, 1], [12, 0], [16, 1]];

const ATTENTION = [
  { tone: "bad", title: "Critical vuln open 9 days in shop-api", detail: "starlette 0.38.2 · past the 7-day SLA · shop" },
  { tone: "warn", title: "Release of billing-api stalled", detail: "Last tag v2.3.0 41 days ago, 27 commits waiting · over 30 days" },
  { tone: "warn", title: "ledger has no CI", detail: "billing · merges run no checks" },
  { tone: "neutral", title: "mobile-app is not on the platform", detail: "mobile · no platform.toml: open Adoption to install" },
] as const;

const DOTS = { bad: "bg-status-bad", warn: "bg-status-warn", neutral: "bg-muted-foreground" } as const;

const PROJECTS = [
  { name: "billing", health: ["At risk", "bad"], apps: 4, deploys: 9, cfr: "22%", lead: "4.6 days", vulns: "1 / 2", gitflow: "81%" },
  { name: "shop", health: ["Attention", "warn"], apps: 6, deploys: 41, cfr: "5%", lead: "1.2 days", vulns: "1 / 0", gitflow: "97%" },
  { name: "mobile", health: ["Healthy", "ok"], apps: 3, deploys: 14, cfr: "0%", lead: "2.1 days", vulns: "0 / 0", gitflow: "100%" },
] as const;

const TH = "h-9 px-3 first:pl-5 last:pr-5 text-left align-middle text-xs font-medium whitespace-nowrap text-secondary";
const TD = "px-3 py-2 align-middle whitespace-nowrap first:pl-5 last:pr-5";

export function OverviewScreen() {
  const top = Math.max(...WEEKLY.map(([s, f]) => s + f));
  return (
    <Frame active="Dashboard" title="Dashboard · Overview">
      <Header tab="Overview" />
      <div className="space-y-5">
        <section aria-label="Key figures" className="grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-6">
          {KPIS.map((k) => (
            <div key={k.label} className="flex min-h-[120px] flex-col rounded-[10px] border border-border bg-surface p-4">
              <span className="text-[13px] text-secondary">{k.label}</span>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-[24px] font-semibold leading-none tabular-nums md:text-[28px]">{k.value}</span>
                <span className={cn("text-xs font-medium", TONES[k.tone])}>{k.delta}</span>
              </div>
              <span className="mt-auto pt-2 text-xs text-muted-foreground">{k.hint}</span>
            </div>
          ))}
        </section>
        <div className="grid gap-5 xl:grid-cols-3">
          <Section
            title="Production deploys per week"
            className="xl:col-span-2"
            aside={
              <div className="flex flex-wrap gap-4 text-xs text-secondary">
                <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-status-run" aria-hidden />Success</span>
                <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-status-warn" aria-hidden />Failed or rolled back</span>
              </div>
            }
          >
            <div className="px-5 py-4">
              <div role="img" aria-label="Production deploys per week, weeks 43 to 48" className="flex h-40 items-end gap-1.5">
                {WEEKLY.map(([s, f], i) => (
                  <div key={i} className="flex h-full flex-1 flex-col justify-end gap-0.5">
                    {f > 0 && <div className="rounded-[3px] bg-status-warn" style={{ height: `${(f / top) * 100}%` }} />}
                    <div className="rounded-t-[3px] bg-status-run" style={{ height: `${(s / top) * 100}%` }} />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex gap-1.5">{WEEKLY.map((_, i) => <span key={i} className="flex-1 text-center text-[11px] tabular-nums text-muted-foreground">W{43 + i}</span>)}</div>
            </div>
          </Section>
          <Section title="Needs attention">
            <ul className="divide-y divide-border-subtle">
              {ATTENTION.map((a) => (
                <li key={a.title} className="flex gap-3 px-5 py-3">
                  <span className={cn("mt-1.5 size-2.5 shrink-0 rounded-full", DOTS[a.tone])} aria-hidden />
                  <div className="min-w-0"><span className="text-sm font-medium">{a.title}</span><p className="truncate text-[13px] text-secondary">{a.detail}</p></div>
                </li>
              ))}
            </ul>
          </Section>
        </div>
        <Section title="Project scorecard" aside={<span className="text-xs text-secondary">Sorted by risk</span>}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm" aria-label="Project scorecard">
              <thead>
                <tr>{["Project", "Health", "Apps", "Deploys", "Change failure", "Lead time", "Crit. / high", "Git-flow"].map((h, i) => <th key={h} scope="col" className={cn(TH, i > 1 && "text-right")}>{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-border-subtle border-t border-border-subtle">
                {PROJECTS.map((p) => (
                  <tr key={p.name}>
                    <td className={cn(TD, "font-medium")}>{p.name}</td>
                    <td className={TD}><Pill tone={p.health[1]}>{p.health[0]}</Pill></td>
                    {[p.apps, p.deploys, p.cfr, p.lead, p.vulns, p.gitflow].map((v, i) => <td key={i} className={cn(TD, "text-right tabular-nums")}>{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
        <p className="text-xs text-muted-foreground">Sources: deployments, releases, CI runs, Security findings, the git-flow rules and Adoption.</p>
      </div>
    </Frame>
  );
}

const DORA = [
  { label: "Deploy frequency", tier: ["Elite", "ok"], value: "2.1 / day", hint: "Prod deploys", weeks: [6, 8, 7, 11, 9, 12, 10, 13, 11, 15, 12, 16], tone: "run" },
  { label: "Lead time for changes", tier: ["High", "run"], value: "1.8 days", hint: "Median, first commit to prod", weeks: [5, 4, 6, 4, 3, 4, 3, 3, 2, 3, 2, 2], tone: "run" },
  { label: "Change failure rate", tier: ["Elite", "ok"], value: "6%", hint: "Failed or rolled-back deploys", weeks: [3, 2, 4, 2, 1, 2, 3, 1, 1, 2, 1, 1], tone: "warn" },
  { label: "Time to restore", tier: ["Elite", "ok"], value: "42 min", hint: "Failed prod deploy to the next good one", weeks: [4, 0, 3, 2, 0, 5, 2, 1, 0, 2, 3, 2], tone: "warn" },
] as const;

const SEVERITIES = [["Critical", "bad", 1], ["High", "warn", 2], ["Medium", "neutral", 5], ["Low", "neutral", 3]] as const;

const SLA = [
  { label: "Critical fixed within 7 days", ratio: 0.8, text: "4 of 5 · 80%", foot: "1 open · 1 past the deadline" },
  { label: "High fixed within 30 days", ratio: 0.92, text: "11 of 12 · 92%", foot: "2 open · 0 past the deadline" },
];

const GOVERNANCE = [
  { label: "Apps on the platform", value: "14 of 17", ratio: 0.82, hint: "With platform.toml" },
  { label: "Protected default branch", value: "17 of 17", ratio: 1, hint: "Direct pushes blocked on the host" },
  { label: "Conventional commits", value: "96%", ratio: 0.96, hint: "Commits in the period" },
  { label: "Apps with CI", value: "16 of 17", ratio: 0.94, hint: "A pipeline builds every change" },
  { label: "Deploy only by tag", value: "100%", ratio: 1, hint: "Prod deploys of a release" },
  { label: "PRs with review", value: "88%", ratio: 0.88, hint: "Merges with at least one approval" },
];

const TEAMS = [
  { team: "Platform", projects: 2, values: ["100%", "100%", "99%", "100%", "100%", "94%"] },
  { team: "Payments", projects: 1, values: ["75%", "100%", "88%", "75%", "100%", "71%"] },
  { team: "Apps", projects: 1, values: ["67%", "100%", "97%", "100%", "100%", "90%"] },
];

function Meter({ ratio, label, warn }: { ratio: number; label: string; warn?: boolean }) {
  const pct = Math.round(ratio * 100);
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="h-1.5 w-full overflow-hidden rounded-full bg-surface-hover">
      <div className={cn("h-full rounded-full", warn ? "bg-status-warn" : "bg-status-run")} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function DeliveryScreen() {
  return (
    <Frame active="Dashboard" title="Dashboard · Delivery">
      <Header tab="Delivery" />
      <section aria-label="DORA metrics" className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-4">
        {DORA.map((d) => {
          const top = Math.max(...d.weeks);
          return (
            <div key={d.label} className="flex flex-col gap-3 rounded-[10px] border border-border bg-surface p-4">
              <div className="flex items-center justify-between gap-2"><span className="text-[13px] text-secondary">{d.label}</span><Pill tone={d.tier[1]}>{d.tier[0]}</Pill></div>
              <span className="text-[28px] font-semibold leading-none tabular-nums">{d.value}</span>
              <div role="img" aria-label={`${d.label}, last 12 weeks`} className="flex h-10 items-end gap-[3px]">
                {d.weeks.map((v, i) => <div key={i} className={cn("flex-1 rounded-[2px]", v === 0 ? "bg-surface-hover" : d.tone === "warn" ? "bg-status-warn" : "bg-status-run")} style={{ height: `${v ? Math.max(8, Math.round((v / top) * 100)) : 8}%` }} />)}
              </div>
              <span className="text-xs text-muted-foreground">{d.hint}</span>
            </div>
          );
        })}
      </section>
    </Frame>
  );
}

export function RiskScreen() {
  return (
    <Frame active="Dashboard" title="Dashboard · Risk">
      <Header tab="Risk" />
      <div className="space-y-5">
        <section aria-label="Vulnerabilities in prod by severity" className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {SEVERITIES.map(([label, tone, n]) => (
            <div key={label} className="flex flex-col items-start gap-2 rounded-[10px] border border-border bg-surface p-4">
              <Pill tone={tone}>{label}</Pill>
              <span className="text-[28px] font-semibold leading-none tabular-nums">{n}</span>
              <span className="text-xs text-muted-foreground">Open in prod, runtime</span>
            </div>
          ))}
        </section>
        <div className="grid gap-5 xl:grid-cols-2">
          <Section title="Fix deadline (SLA)" description="Critical in 7 days, high in 30. Fixed means the tag with the fix is deployed to prod.">
            <div className="space-y-4 px-5 py-4">
              {SLA.map((s) => (
                <div key={s.label} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm"><span>{s.label}</span><span className="tabular-nums text-secondary">{s.text}</span></div>
                  <Meter ratio={s.ratio} label={s.label} />
                  <p className="text-xs text-secondary">{s.foot}</p>
                </div>
              ))}
            </div>
          </Section>
          <Section title="Process and governance" description="How much of the work follows the rules the organization set.">
            <div className="grid gap-x-6 gap-y-5 px-5 py-4 sm:grid-cols-2 2xl:grid-cols-3">
              {GOVERNANCE.map((g) => (
                <div key={g.label} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3 text-sm"><span>{g.label}</span><span className="tabular-nums text-secondary">{g.value}</span></div>
                  <Meter ratio={g.ratio} label={g.label} warn={g.ratio < 0.9} />
                  <span className="text-xs text-muted-foreground">{g.hint}</span>
                </div>
              ))}
            </div>
          </Section>
        </div>
        <Section title="Governance by team" description="Only owners and admins compare teams.">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm" aria-label="Governance by team">
              <thead><tr><th scope="col" className={TH}>Team</th>{GOVERNANCE.map((g) => <th key={g.label} scope="col" className={cn(TH, "text-right")}>{g.label}</th>)}</tr></thead>
              <tbody className="divide-y divide-border-subtle border-t border-border-subtle">
                {TEAMS.map((t) => (
                  <tr key={t.team}>
                    <td className={cn(TD, "font-medium")}>{t.team}<span className="ml-2 text-xs font-normal text-secondary">{t.projects} {t.projects === 1 ? "project" : "projects"}</span></td>
                    {t.values.map((v, i) => <td key={i} className={cn(TD, "text-right tabular-nums")}>{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      </div>
    </Frame>
  );
}
