import { ArrowUpRight, Check, ChevronDown, ClipboardCopy, FolderGit2, GitBranch, GitPullRequest, Layers, RefreshCw, Sparkles, Users } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/panel";
import { cn } from "@/lib/utils";
import { AppPanel, Frame, Tabs } from "./chrome";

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
  { pkg: "word-wrap", version: "1.2.3", id: "GHSA-j8xg-fqg3-53r7", kind: "transitive · dev only", severity: "Low", apps: "shop-web", running: "main only", prod: false, fix: "none compatible", open: "2 weeks" },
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
      <Tabs label="Project" tabs={["Apps", "Security", "Overview", "Delivery", "Risk"]} active="Security" />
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
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground"><GitPullRequest className="size-3.5" strokeWidth={1.75} />Open fix PR</span>
              <span className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-sm font-medium"><Sparkles className="size-3.5" strokeWidth={1.75} />Fix with AI</span>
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
