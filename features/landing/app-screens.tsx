import { Boxes, CalendarOff, Check, Cloud, ExternalLink, GitBranch, GitPullRequest, Plus, Search, ShieldCheck, Tag, UserCheck, Users, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/panel";
import { AppHeader, AppPanel, Frame } from "./chrome";

function SummaryCard({ label, value, badge, icon: Icon }: { label: string; value: ReactNode; badge?: ReactNode; icon: LucideIcon }) {
  return (
    <div className="flex h-[104px] min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-surface px-[18px] py-[17px]">
      <div className="flex items-center justify-between text-xs text-muted-foreground">{label}<Icon className="size-4" strokeWidth={1.75} aria-hidden /></div>
      <div className="mt-auto flex min-w-0 items-center gap-2 pt-3">
        <div className="min-w-0 truncate font-mono text-lg font-semibold leading-6">{value}</div>
        {badge && <span className="shrink-0">{badge}</span>}
      </div>
    </div>
  );
}

function Item({ icon: Icon, label, aside, children }: { icon: LucideIcon; label: string; aside?: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 px-4 py-3 text-sm">
      <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} aria-hidden />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">{label}</span>
          {aside && <span className="text-[13px] underline-offset-4">{aside}</span>}
        </div>
        <div className="mt-1 min-w-0">{children}</div>
      </div>
    </div>
  );
}

const EVENTS = [
  { icon: Cloud, title: "Deployment 1.4.2 to prod", detail: "prod · aws/lambda", status: "success", tone: "success" as const, at: "2 hours ago" },
  { icon: Tag, title: "Release v1.4.2", detail: "from main · 14 commits", status: "verified", tone: "success" as const, at: "2 hours ago" },
  { icon: Cloud, title: "Deployment 1.4.2 to staging", detail: "staging · aws/lambda", status: "success", tone: "success" as const, at: "3 hours ago" },
  { icon: Cloud, title: "Deployment 1.4.1 to prod", detail: "prod · aws/lambda", status: "failure", tone: "danger" as const, at: "2 days ago" },
];

function Check_({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <Icon className="size-4 shrink-0 text-secondary" strokeWidth={1.75} aria-hidden />
      <div className="min-w-0"><div className="text-xs text-muted-foreground">{label}</div><div className="truncate text-sm">{value}</div></div>
    </div>
  );
}

export function AppOverviewScreen() {
  return (
    <Frame active="Projects" title="shop-api · Overview" panel={<AppPanel project="shop" app="shop-api" active="Overview" />}>
      <AppHeader project="shop" app="shop-api" labels={["python", "fastapi", "web"]} />
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard label="Branch" value="main" icon={GitBranch} />
        <SummaryCard label="Version" value="1.4.2" badge={<Badge>Current</Badge>} icon={Tag} />
        <SummaryCard label="Latest tag" value="v1.4.2" icon={Tag} />
        <SummaryCard label="Deploy" value="aws/lambda" badge={<Badge tone="ok">Configured</Badge>} icon={Cloud} />
      </div>
      <div className="mt-4 grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          <Panel>
            <PanelHeader title="Repository health" aside={<Badge tone="ok" className="gap-1"><Check className="size-3" strokeWidth={2.5} aria-hidden />Ready</Badge>} />
            <div className="grid grid-cols-1 divide-y divide-border-subtle sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <Check_ icon={Workflow} label="Pending changes" value="None" />
              <Check_ icon={GitBranch} label="Commits checked" value="14" />
              <Check_ icon={ShieldCheck} label="Branch policy" value="Valid" />
            </div>
            <div className="border-t border-border px-4 py-2.5 text-xs text-muted-foreground">Last check completed on <span className="font-mono">main</span></div>
          </Panel>
          <Panel>
            <PanelHeader title={<><GitBranch className="size-4 text-secondary" strokeWidth={1.75} aria-hidden /> Current branch</>} aside={<Badge className="font-mono">main</Badge>} />
            <div className="divide-y divide-border-subtle">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 text-sm">
                <span className="text-xs text-muted-foreground">CI</span>
                <Badge tone="success">success</Badge>
                <span className="inline-flex items-center gap-1">ci #482 <ExternalLink className="size-3 shrink-0" strokeWidth={1.75} aria-hidden /></span>
                <span className="text-xs text-secondary">2 hours ago</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 text-sm">
                <span className="text-xs text-muted-foreground">Pull request</span>
                <span className="min-w-0 text-secondary">14 commits to propose.</span>
                <span className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground"><GitPullRequest className="size-3.5" strokeWidth={2} aria-hidden /> Open pull request</span>
              </div>
            </div>
          </Panel>
          <Panel>
            <PanelHeader title="Recent activity" aside={<span className="text-[13px] text-secondary">Deployments</span>} />
            <ul className="divide-y divide-border-subtle">
              {EVENTS.map((e) => (
                <li key={e.title} className="flex min-h-[64px] items-center gap-3 px-5 py-3">
                  <span className="hidden size-9 shrink-0 items-center justify-center rounded-md border border-border text-secondary sm:flex"><e.icon className="size-4" strokeWidth={1.75} aria-hidden /></span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[15px] font-medium">{e.title}</div>
                    <div className="truncate font-mono text-[13px] text-secondary">{e.detail}</div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-4">
                    <Badge tone={e.tone} className="h-6 px-2.5">{e.status}</Badge>
                    <span className="whitespace-nowrap text-right text-[13px] text-secondary sm:w-[84px]">{e.at}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
        <div className="min-w-0 space-y-4">
          <Panel>
            <PanelHeader title="Readiness" />
            <div className="divide-y divide-border-subtle">
              <Item icon={ShieldCheck} label="Branch protection" aside="Settings">
                <Badge tone="success">Active</Badge>
                <p className="mt-1 text-[13px] text-secondary">8 rules · 5 active on GitHub · 3 via required checks</p>
              </Item>
              <Item icon={UserCheck} label="Deploy approval" aside="Policies">
                <ul className="space-y-0.5"><li>Critical scopes <span className="text-secondary">· 1 approval</span></li></ul>
              </Item>
              <Item icon={CalendarOff} label="Freeze windows" aside="Calendar">
                <div>Year-end freeze</div>
                <div className="font-mono text-xs text-secondary">Fri 18 Dec 18:00 → Mon 21 Dec 09:00 <span className="text-muted-foreground">America/Sao_Paulo</span></div>
                <div className="text-xs text-muted-foreground">high, critical scopes</div>
              </Item>
            </div>
          </Panel>
          <Panel>
            <PanelHeader title="Ownership" />
            <Item icon={Users} label="Team"><span>Platform</span></Item>
          </Panel>
          <Panel>
            <PanelHeader title="Dependencies" />
            <ul className="divide-y divide-border-subtle">
              {[{ name: "shop-db", provider: "postgres" }, { name: "shop-cache", provider: "redis" }].map((d) => (
                <li key={d.name} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                  <Boxes className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} aria-hidden />
                  <span className="min-w-0 flex-1 truncate font-mono text-[13px]">{d.name}</span>
                  <Badge className="shrink-0 font-mono">{d.provider}</Badge>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </Frame>
  );
}

const ENTRIES = [
  { title: "Rollback runbook", updated: "Updated 3 days ago", tags: ["runbook", "prod"], body: ["Roll back from the deployment page or with deployments_rollback.", "Check the readiness of the previous tag first; a migration that already ran is not undone."] },
  { title: "Upload limits", updated: "Updated 2 weeks ago", tags: ["api"], body: ["Multipart bodies are capped at 10 MB and answer 413 above it.", "The cap lives in the gateway and in the app; change both together."] },
];

export function ContextScreen() {
  return (
    <Frame active="Projects" title="shop-api · Context" panel={<AppPanel project="shop" app="shop-api" active="Context" />}>
      <AppHeader project="shop" app="shop-api" labels={["python", "fastapi", "web"]} />
      <Panel>
        <PanelHeader title="Context" description="Short Markdown notes kept on the platform for this project or app." aside={<span className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground"><Plus className="size-4" aria-hidden />New entry</span>} />
        <PanelBody className="flex flex-col gap-3">
          <div className="flex gap-2">
            <div className="flex h-9 flex-1 items-center rounded-md border border-border bg-background px-3 text-sm text-muted-foreground">Search title and body</div>
            <span className="inline-flex h-9 items-center gap-2 rounded-md border border-border px-4 text-sm font-medium"><Search className="size-4" aria-hidden />Search</span>
          </div>
          <div role="group" aria-label="Filter by tag" className="flex flex-wrap gap-1.5">
            {["api", "prod", "runbook"].map((t, i) => <Badge key={t} tone={i === 2 ? "inverse" : "neutral"}>{t}</Badge>)}
          </div>
        </PanelBody>
      </Panel>
      <ul className="mt-4 flex flex-col gap-3">
        {ENTRIES.map((e) => (
          <li key={e.title}>
            <Panel>
              <PanelHeader
                title={e.title}
                description={e.updated}
                aside={<div className="flex gap-2"><span className="inline-flex h-8 items-center rounded-md border border-border px-3 text-sm">Edit</span><span className="inline-flex h-8 items-center rounded-md border border-border px-3 text-sm">Delete</span></div>}
              />
              <PanelBody className="flex flex-col gap-3">
                <div className="flex flex-wrap gap-1.5">{e.tags.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                <div className="space-y-2 text-sm leading-6">{e.body.map((line) => <p key={line}>{line}</p>)}</div>
              </PanelBody>
            </Panel>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
