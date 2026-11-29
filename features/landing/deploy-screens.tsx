import { Check, ChevronDown, ChevronRight, CircleDashed, Cloud, Layers, Loader2, MoreHorizontal, Package, Pause, Plus, Rocket, Square, X } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/panel";
import { cn } from "@/lib/utils";
import { AppPanel, Frame } from "./chrome";

type Tone = "done" | "active" | "pending";

const STEPS: { label: string; target?: number; note?: string; time?: string; tone: Tone; log?: string[] }[] = [
  { label: "Deploy new version", time: "38s", tone: "done" },
  { label: "Health check", time: "3s", tone: "done" },
  { label: "Shift traffic", target: 5, time: "2s", tone: "done" },
  { label: "Wait", note: "5m", time: "5m 00s", tone: "done" },
  { label: "Shift traffic", target: 25, time: "2s", tone: "done" },
  { label: "Wait", note: "5m", time: "2m 41s", tone: "active", log: ["$ wait 300s before the next traffic step", "alias live: 0.0.2 at 25%, 0.0.1 at 75% (observed)", "health https://api.shop.example/health 200", "next step in 2m 19s"] },
];

const MARK: Record<Tone, { icon: typeof Check; className: string; spin?: boolean }> = {
  done: { icon: Check, className: "border-status-ok/40 bg-status-ok/10 text-status-ok" },
  active: { icon: Loader2, className: "border-status-warn/40 bg-status-warn/10 text-status-warn", spin: true },
  pending: { icon: CircleDashed, className: "border-border bg-surface text-muted-foreground" },
};

function Item({ last, tone, icon, children }: { last: boolean; tone: Tone; icon?: typeof Check; children: ReactNode }) {
  const look = MARK[tone];
  const Icon = icon ?? look.icon;
  return (
    <li className="relative pl-9">
      {!last && <span aria-hidden className="absolute bottom-0 left-[11px] top-[29px] border-l border-dotted border-border-hover" />}
      <span aria-hidden className={cn("absolute left-0 top-1.5 z-10 inline-flex size-[23px] items-center justify-center rounded-full border", look.className)}>
        <Icon className={cn("size-3", look.spin && "animate-spin motion-reduce:animate-none")} strokeWidth={2} />
      </span>
      {children}
    </li>
  );
}

const ROW = "flex w-full min-w-0 items-center gap-2 rounded-md px-2 py-2 text-left text-sm";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-secondary">{label}</dt>
      <dd className="mt-0.5 truncate text-sm font-medium">{children}</dd>
    </div>
  );
}

function Log({ title, lines, className }: { title: string; lines: string[]; className?: string }) {
  return (
    <section className={cn("min-w-0", className)}>
      <div className="mb-1.5 flex items-center gap-2"><span className="text-xs text-secondary">{title}</span></div>
      <pre className="overflow-auto whitespace-pre-wrap rounded-lg border border-border bg-background p-3 font-mono text-xs leading-5 text-secondary [overflow-wrap:anywhere]">
        {lines.map((l, i) => <span key={i} className={cn("block", l.startsWith("$ ") && "text-foreground")}>{l}</span>)}
      </pre>
    </section>
  );
}

const control = "inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-sm";

export function RolloutScreen() {
  return (
    <Frame active="Projects" title="shop-api · Deployment" panel={<AppPanel project="shop" app="shop-api" active="Deployments" />}>
      <div className="space-y-4">
        <Panel>
          <PanelHeader title={<>Deploy <span className="font-mono font-normal text-secondary">3f2a9c1e</span><Badge tone="warning">Running</Badge></>} />
          <PanelBody>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
              <Field label="Stage">prod</Field>
              <Field label="Type">Deploy</Field>
              <Field label="Version"><span className="font-mono">0.0.2</span></Field>
              <Field label="By">fernando</Field>
              <Field label="Started">9 min ago</Field>
              <Field label="Finished">—</Field>
              <Field label="Duration">9m 06s</Field>
              <Field label="Attempts">1</Field>
            </dl>
          </PanelBody>
        </Panel>
        <Panel>
          <PanelHeader
            title={<>Rollout <span className="font-mono font-normal text-secondary">aws/lambda</span><Badge tone="warning">Running</Badge></>}
            aside={<div className="flex flex-wrap items-center gap-2"><span className={control}><Pause className="size-3.5" strokeWidth={1.75} />Pause</span><span className={control}><Square className="size-3.5" strokeWidth={1.75} />Abort</span></div>}
          />
          <PanelBody className="space-y-5 text-sm">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 rounded-lg border border-border-subtle bg-background px-3 py-2.5 lg:grid-cols-4">
              <Field label="Strategy">Canary</Field>
              <Field label="Configuration">5% → 25% → 50% → 100%</Field>
              <Field label="Rollback">Automatic</Field>
              <Field label="Approval">Not required · 0s bake</Field>
            </dl>
            <section aria-label="Traffic split" className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-secondary">
                <span className="inline-flex min-w-0 items-center gap-1.5"><span aria-hidden className="size-2 shrink-0 rounded-full bg-border-hover" />Current version<span className="truncate font-mono">v0.0.1</span><span className="font-mono text-foreground">75%</span></span>
                <span className="inline-flex min-w-0 items-center gap-1.5"><span aria-hidden className="size-2 shrink-0 rounded-full bg-status-ok" />New version<span className="truncate font-mono">v0.0.2</span><span className="font-mono text-foreground">25%</span></span>
              </div>
              <div role="progressbar" aria-label="New version receives 25% of traffic, current version 75%" aria-valuemin={0} aria-valuemax={100} aria-valuenow={25} className="flex h-2 overflow-hidden rounded-full border border-border bg-background">
                <div className="w-3/4 bg-border-hover" />
                <div className="w-1/4 bg-status-ok" />
              </div>
            </section>
            <ol aria-label="Deployment steps">
              {STEPS.map((s, i) => (
                <Item key={i} last={false} tone={s.tone}>
                  <div className={ROW}>
                    <span className="shrink-0 font-medium">{s.label}</span>
                    {s.target !== undefined && <span className="shrink-0 rounded-full border border-border px-1.5 font-mono text-xs text-secondary">{s.target}% target</span>}
                    {s.note && <span className="min-w-0 truncate text-[13px] text-secondary">{s.note}</span>}
                    <span className="ml-auto min-w-0 truncate text-xs text-secondary">{s.time}</span>
                    <ChevronRight aria-hidden className={cn("size-3.5 shrink-0 text-secondary", s.log && "rotate-90")} strokeWidth={1.75} />
                  </div>
                  {s.log && <Log title="Wait log" lines={s.log} className="mb-2 ml-2" />}
                </Item>
              ))}
              <Item last={false} tone="pending" icon={Layers}>
                <div className={ROW}>
                  <span className="font-medium">Remaining traffic shifts</span>
                  <span className="shrink-0 font-mono text-xs text-secondary">· 50%–100%</span>
                  <span className="ml-auto shrink-0 text-xs text-secondary">3 steps</span>
                  <ChevronRight aria-hidden className="size-3.5 shrink-0 text-secondary" strokeWidth={1.75} />
                </div>
              </Item>
              <Item last tone="pending">
                <div className={ROW}><span className="shrink-0 font-medium">Retire old version</span></div>
              </Item>
            </ol>
          </PanelBody>
        </Panel>
      </div>
    </Frame>
  );
}

export function QueuedScreen() {
  return (
    <Frame active="Projects" title="shop-api · Queued deployment">
      <Panel>
        <PanelHeader title={<>Deploy <span className="font-mono font-normal text-secondary">7c41e0b2</span><Badge>Queued</Badge></>} />
        <PanelBody className="space-y-5">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
            <Field label="Stage">prod</Field>
            <Field label="Type">Deploy</Field>
            <Field label="Version"><span className="font-mono">0.0.3</span></Field>
            <Field label="By">ci</Field>
          </dl>
          <Log title="Platform log" lines={["Queued: a deployment to prod run step by step is running and holds the scope."]} />
        </PanelBody>
      </Panel>
    </Frame>
  );
}

const TARGETS = [
  { name: "lambda", kind: "AWS Lambda", id: "aws/lambda", scopes: "dev, prod", runs: "Platform", overlay: { label: "Applied", tone: "success" as const }, plugin: true },
  { name: "edge", kind: "Dokploy", id: "dokploy", scopes: "staging", runs: "Platform", overlay: { label: "Applied", tone: "success" as const }, plugin: true },
  { name: "container", kind: "Docker", id: "docker", scopes: "All scopes", runs: "GitHub Actions · deploy.yml", overlay: { label: "Pending changes", tone: "info" as const }, plugin: false },
];

const KINDS = [
  { label: "AWS Lambda (aws/lambda)", selected: true },
  { label: "Docker (docker)" },
  { label: "Dokploy (dokploy)" },
  { label: "AWS Amplify (aws/amplify)", hint: "aws/amplify serves static sites; express is a server — use aws/lambda or docker" },
];

function AddTargetDialog() {
  return (
    <div className="flex w-full flex-col rounded-lg border border-border bg-surface">
      <div className="flex items-start justify-between gap-3 px-4 pt-4">
        <h3 className="text-base font-semibold leading-6">Add deploy target</h3>
        <X className="size-4 text-secondary" aria-hidden />
      </div>
      <div className="space-y-3 px-4 py-4 text-sm">
        <div>
          <span className="mb-1 block text-xs text-secondary">Kind</span>
          <div className="flex h-9 items-center gap-2 rounded-md border border-foreground bg-background pl-3 pr-2.5"><Cloud className="size-4 text-secondary" strokeWidth={1.75} /><span className="min-w-0 flex-1 truncate">AWS Lambda (aws/lambda)</span><ChevronDown className="size-4 rotate-180 text-secondary" strokeWidth={1.75} /></div>
          <ul role="listbox" aria-label="Kind" className="mt-1 rounded-lg border border-border bg-surface p-1 shadow-[0_12px_32px_rgba(0,0,0,0.55)]">
            {KINDS.map((k) => (
              <li key={k.label} role="option" aria-selected={!!k.selected} aria-disabled={!!k.hint} className={cn("flex items-start gap-2 rounded-md px-2.5 py-2 text-[13px]", k.selected ? "bg-surface-hover text-foreground" : "text-secondary", k.hint && "opacity-50")}>
                <span className="min-w-0 flex-1">{k.label}{k.hint && <span className="ml-2 font-sans text-xs text-muted-foreground">{k.hint}</span>}</span>
                {k.selected && <Check className="mt-0.5 size-3.5 shrink-0" strokeWidth={2.5} />}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function TargetsScreen() {
  return (
    <Frame active="Projects" title="shop-api · Settings › Deploy">
      <div className="grid grid-cols-1 gap-4 2xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <Panel>
        <PanelHeader title="Deploy targets" description="Where each release goes, which scopes a target serves and who runs it." aside={<span className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground"><Plus className="size-4" strokeWidth={1.75} />Add target</span>} />
        <PanelBody>
          <ul className="divide-y divide-border-subtle rounded-md border border-border" aria-label="Deploy targets">
            {TARGETS.map((t) => (
              <li key={t.name} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2.5 text-sm">
                <div className="flex min-w-0 flex-1 basis-40 items-center gap-2.5">
                  {t.plugin ? <Cloud className="size-5 shrink-0 text-secondary" strokeWidth={1.5} /> : <Package className="size-5 shrink-0 text-secondary" strokeWidth={1.5} />}
                  <div className="min-w-0"><div className="truncate font-mono">{t.name}</div><div className="truncate text-xs text-secondary">{t.kind} · {t.id}</div></div>
                </div>
                <div className="basis-24 text-[13px]"><span className="block text-xs text-secondary">Scopes</span>{t.scopes}</div>
                <div className="basis-40 text-[13px]"><span className="block text-xs text-secondary">Runs on</span>{t.runs}</div>
                <Badge tone={t.overlay.tone}>{t.overlay.label}</Badge>
                <MoreHorizontal className="ml-auto size-4 text-secondary" strokeWidth={1.75} aria-hidden />
              </li>
            ))}
          </ul>
        </PanelBody>
      </Panel>
      <AddTargetDialog />
      </div>
    </Frame>
  );
}

export function DeploymentsTableScreen() {
  const rows = [
    { status: <Badge tone="warning">Running</Badge>, stage: "prod", strategy: "Canary", version: "0.0.2", by: "fernando", when: "9 min ago" },
    { status: <Badge tone="warning">Running</Badge>, stage: "dev", strategy: "Rolling", version: "0.0.3", by: "ci", when: "1 min ago" },
    { status: <Badge>Queued</Badge>, stage: "prod", strategy: "Canary", version: "0.0.3", by: "ci", when: "just now" },
    { status: <Badge tone="danger">Rolled back</Badge>, stage: "prod", strategy: "Blue-Green", version: "0.0.1", by: "fernando", when: "yesterday" },
  ];
  return (
    <Frame active="Projects" title="shop-api · Deployments">
      <Panel>
        <PanelHeader title="Deployments" aside={<span className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground"><Rocket className="size-3.5" strokeWidth={1.75} />New deployment</span>} />
        <div className="divide-y divide-border-subtle text-xs">
          <div className="flex items-center gap-3 px-4 py-2 text-secondary">
            <span className="w-24 shrink-0">Status</span>
            <span className="w-10 shrink-0">Stage</span>
            <span className="hidden w-20 shrink-0 sm:inline">Strategy</span>
            <span className="w-12 shrink-0">Version</span>
            <span className="ml-auto hidden sm:inline">Started</span>
          </div>
          {rows.map((r, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-2.5">
              <span className="w-24 shrink-0">{r.status}</span>
              <span className="w-10 shrink-0 font-mono">{r.stage}</span>
              <span className="hidden w-20 shrink-0 sm:inline"><Badge className="h-5 px-1.5 text-[11px]">{r.strategy}</Badge></span>
              <span className="w-12 shrink-0 font-mono">{r.version}</span>
              <span className="ml-auto hidden text-secondary sm:inline">{r.when}</span>
            </div>
          ))}
        </div>
      </Panel>
    </Frame>
  );
}
