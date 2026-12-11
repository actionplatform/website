import { ArrowRight, Boxes, ChevronDown, CircleAlert, FileBox, Search, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Frame, PageTitle } from "./chrome";

type Kind = "Skill" | "Plugin" | "Asset";

type Item = { name: string; kind: Kind; version: string; score: number | null; description: string; scope: string; targets: string[]; action: "Install" | "Export" };

const KIND_ICON: Record<Kind, LucideIcon> = { Skill: Sparkles, Plugin: Boxes, Asset: FileBox };

const ITEMS: Item[] = [
  { name: "release-notes", kind: "Skill", version: "v1.3.0", score: 96, description: "Drafts the changelog and the release notes from the Conventional Commits since the last tag.", scope: "Organization", targets: ["claude", "codex"], action: "Install" },
  { name: "review-checklist", kind: "Skill", version: "v0.9.2", score: 80, description: "A pull request review pass: tests, migrations, rollbacks and what the diff leaves out.", scope: "Project", targets: ["claude", "codex"], action: "Install" },
  { name: "dokploy-deploy", kind: "Plugin", version: "v2.0.1", score: 91, description: "Deploy target for Dokploy with preflight, verify and readiness checks.", scope: "Organization", targets: ["claude", "codex", "chatgpt"], action: "Install" },
  { name: "incident-prompts", kind: "Asset", version: "v1.0.0", score: 64, description: "Prompt pack for triaging an alert and writing the post-incident review.", scope: "App", targets: ["chatgpt"], action: "Export" },
  { name: "api-style-guide", kind: "Skill", version: "v1.1.0", score: null, description: "Naming, pagination and error shapes for the shop APIs.", scope: "Project", targets: ["claude"], action: "Install" },
  { name: "terraform-plan", kind: "Plugin", version: "v0.4.0", score: 78, description: "Runs a plan on every pull request and posts the diff for the approvers.", scope: "Organization", targets: ["claude"], action: "Install" },
];

const TABS = [{ label: "All", count: 6 }, { label: "Skills", count: 3 }, { label: "Plugins", count: 2 }, { label: "Assets", count: 1 }];

function band(score: number): { label: string; tone: "success" | "info" | "warning" } {
  if (score >= 90) return { label: "Excellent", tone: "success" };

  if (score >= 70) return { label: "Good", tone: "info" };

  return { label: "Low", tone: "warning" };
}

function Score({ score }: { score: number | null }) {
  if (score === null) return <Badge className="shrink-0">Not scored</Badge>;

  const b = band(score);

  return (
    <Badge tone={b.tone} aria-label={`Score ${score}, ${b.label}`} className="shrink-0 gap-1 tabular-nums">
      <span className="font-semibold">{score}</span>
      <span>{b.label}</span>
    </Badge>
  );
}

function Card({ item }: { item: Item }) {
  const Icon = KIND_ICON[item.kind];
  const shown = item.targets.slice(0, 3);
  const extra = item.targets.length - shown.length;

  return (
    <article aria-label={`${item.name}, ${item.kind}`} className="flex flex-col rounded-lg border border-border bg-surface p-4">
      <div className="flex items-start gap-3">
        <div className="flex size-[42px] shrink-0 items-center justify-center rounded-lg border border-[#292929] bg-[#0e0e0e]">
          <Icon aria-hidden className="size-[22px] text-secondary" strokeWidth={1.5} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold leading-6">{item.name}</h3>
          <p className="truncate text-[13px] text-secondary">{item.kind} · {item.version}</p>
        </div>
        <Score score={item.score} />
      </div>
      <p className="mt-3 line-clamp-2 text-sm leading-5 text-secondary">{item.description}</p>
      <ul aria-label="Scope and targets" className="mt-3 flex flex-wrap gap-1.5">
        <li><Badge className="h-6 px-2">{item.scope}</Badge></li>
        {shown.map((t) => <li key={t}><Badge className="h-6 px-2 font-mono">{t}</Badge></li>)}
        {extra > 0 && <li><Badge className="h-6 px-2" aria-label={`${extra} more targets`}>+{extra}</Badge></li>}
      </ul>
      <div className="mt-auto flex items-center justify-end border-t border-[#242424] pt-3.5">
        <span className="mt-3 flex h-[34px] items-center gap-1.5 whitespace-nowrap rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground">{item.action} <ArrowRight aria-hidden className="size-3.5" strokeWidth={2} /></span>
      </div>
    </article>
  );
}

function Select({ label }: { label: string }) {
  return <span className="flex h-11 items-center justify-between gap-3 rounded-lg border border-[#2a2a2a] bg-[#101010] px-3 text-sm md:min-w-[160px]">{label}<ChevronDown className="size-4 text-secondary" strokeWidth={1.75} aria-hidden /></span>;
}

export function RegistryScreen() {
  return (
    <Frame active="Registry" title="Registry">
      <PageTitle
        title="Registry"
        badge={<Badge className="h-[26px] bg-surface px-2.5 text-xs font-medium">6 packages</Badge>}
        description="Skills, plugins and assets your organization publishes, scored for quality and ready to install."
        actions={<div className="flex shrink-0 gap-2"><span className="inline-flex h-9 items-center rounded-md border border-border px-4 text-sm font-medium">Lint a folder</span><span className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">Publish</span></div>}
      />
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex h-11 flex-1 items-center rounded-lg border border-[#2a2a2a] bg-[#101010] pl-10 text-sm text-muted-foreground">
          <Search aria-hidden className="absolute left-3.5 size-[17px]" strokeWidth={1.75} />
          Search packages...
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:flex">
          <Select label="All scopes" />
          <Select label="All targets" />
          <Select label="Score, highest first" />
        </div>
      </div>
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {TABS.map((t, i) => (
          <span key={t.label} className={cn("flex h-[38px] shrink-0 items-center gap-2 whitespace-nowrap rounded-[7px] border px-3.5 text-sm", i === 0 ? "border-foreground bg-foreground text-primary-foreground" : "border-border text-secondary")}>
            {t.label}
            <span className={cn("rounded-full px-1.5 text-xs tabular-nums", i === 0 ? "bg-black/10 text-primary-foreground" : "bg-surface-hover text-muted-foreground")}>{t.count}</span>
          </span>
        ))}
      </div>
      <div className="mb-3.5 mt-5 flex items-center justify-between">
        <div className="text-sm font-semibold">All packages</div>
        <p className="text-[13px] text-secondary">6 results</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {ITEMS.map((item) => <Card key={item.name} item={item} />)}
      </div>
    </Frame>
  );
}

const FINDINGS = [
  { rule: "description-trigger", weight: 10, message: "description has no usage trigger", fix: "Include a phrase such as 'Use when ...' so agents know when to load it" },
  { rule: "sections", weight: 10, message: "Expected sections are missing", fix: "Add a 'When to use' section and a 'Steps' section" },
];

export function QualityReportScreen() {
  return (
    <Frame active="Registry" title="Registry · Quality report">
      <PageTitle title="review-checklist" description="Skill · v0.9.2 · Project scope" />
      <section aria-label="Quality report" className="overflow-hidden rounded-lg border border-border bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
          <h3 className="text-sm font-semibold">Quality report</h3>
          <Score score={80} />
        </div>
        <p className="border-b border-border-subtle px-4 py-3 text-[13px] text-secondary">Good. Minimum to publish is 70.</p>
        <ul className="divide-y divide-border-subtle">
          {FINDINGS.map((f) => (
            <li key={f.rule} className="flex gap-3 px-4 py-3">
              <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-status-warn" strokeWidth={1.75} />
              <div className="min-w-0 flex-1 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[13px] font-medium">{f.rule}</span>
                  <Badge tone="warning" className="h-5 px-2">Advice</Badge>
                  <span className="text-xs text-muted-foreground">−{f.weight}</span>
                </div>
                <p className="mt-1 text-secondary">{f.message}</p>
                <p className="mt-1 text-[13px]"><span className="text-muted-foreground">Fix: </span>{f.fix}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </Frame>
  );
}
