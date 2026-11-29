import { Check, ChevronDown, Circle, CircleDot, ExternalLink, GitMerge, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/panel";
import { cn } from "@/lib/utils";
import { AppHeader, AppPanel, Frame } from "./chrome";

type State = "done" | "current" | "todo";

const ICON = { done: Check, current: CircleDot, todo: Circle };

const STAGES: { label: string; state: State; detail: string }[] = [
  { label: "Issue", state: "done", detail: "#142" },
  { label: "Branch", state: "done", detail: "chore/142-aws-lambda from develop" },
  { label: "Commit", state: "done", detail: "a41c9e07d2b3" },
  { label: "Pull request", state: "done", detail: "#143" },
  { label: "CI", state: "current", detail: "Waiting on the checks" },
  { label: "Merged", state: "todo", detail: "" },
  { label: "Release", state: "todo", detail: "" },
  { label: "Deploy", state: "todo", detail: "" },
];

export function ChangeRunScreen() {
  return (
    <Frame active="Projects" title="shop-api · Overview" panel={<AppPanel project="shop" app="shop-api" active="Overview" />}>
      <AppHeader project="shop" app="shop-api" labels={["web", "python", "ci: github"]} />
      <div className="space-y-4">
        <div role="status" className="flex flex-col gap-3 rounded-lg border border-border bg-surface px-4 py-3 sm:flex-row sm:items-center">
          <GitMerge className="size-5 shrink-0 text-secondary" strokeWidth={1.75} />
          <div className="min-w-0 flex-1 text-sm">
            <div className="break-words font-medium">back-merge pending: manual mode: review and merge #151 · PR #151</div>
            <div className="text-[13px] text-secondary"><span className="font-mono">chore/sync-main-1.4.2</span> brings <span className="font-mono">main</span> back into <span className="font-mono">develop</span>; a release from <span className="font-mono">develop</span> is refused until it is merged.</div>
          </div>
          <span className="inline-flex h-9 shrink-0 items-center gap-1.5 self-start rounded-md border border-border px-3 text-sm sm:self-auto">Open PR #151 <ExternalLink className="size-3.5" strokeWidth={1.75} /></span>
        </div>
        <Panel>
          <PanelHeader title="Apply the aws/lambda deploy overlay on shop-api" description="Automatic · chore/142-aws-lambda → develop" aside={<Badge>Waiting on CI</Badge>} />
          <PanelBody className="space-y-3 text-sm">
            <ol aria-label="Change run timeline" className="space-y-1.5">
              {STAGES.map((s) => {
                const Icon = ICON[s.state];
                return (
                  <li key={s.label} className="flex items-start gap-2">
                    <Icon aria-hidden className={cn("mt-0.5 size-4 shrink-0", s.state === "done" ? "text-foreground" : "text-secondary")} strokeWidth={1.75} />
                    <span className={cn("w-28 shrink-0", s.state === "todo" && "text-secondary")}>{s.label}</span>
                    <span className="min-w-0 break-words font-mono text-[12px] text-secondary">{s.detail}</span>
                  </li>
                );
              })}
            </ol>
            <div className="flex flex-wrap gap-3 text-[13px]">
              <span className="inline-flex items-center gap-1 underline underline-offset-4">Issue #142 <ExternalLink className="size-3.5" strokeWidth={1.75} /></span>
              <span className="inline-flex items-center gap-1 underline underline-offset-4">Pull request #143 <ExternalLink className="size-3.5" strokeWidth={1.75} /></span>
            </div>
          </PanelBody>
        </Panel>
      </div>
    </Frame>
  );
}

const FILES = ["template.yaml", "samconfig.toml", "Makefile", "DEPLOY.md", "platform.toml"];

export function ChangeRunDialog() {
  return (
    <div role="img" aria-label="Apply overlay dialog" className="flex w-full flex-col rounded-lg border border-border bg-surface text-left">
      <div className="flex items-start justify-between gap-3 px-4 pt-4">
        <div className="min-w-0">
          <h3 className="text-base font-semibold leading-6">Apply the overlay of aws/lambda</h3>
          <p className="mt-1 text-sm text-secondary">The overlay&apos;s files join the pending changes. The pending changes, and platform.toml when the repository&apos;s copy differs, reach the repository through the code host&apos;s API and a pull request.</p>
        </div>
        <X className="mt-1 size-4 shrink-0 text-secondary" aria-hidden />
      </div>
      <div className="space-y-3 px-4 py-4 text-sm">
        <div role="radiogroup" aria-label="Flow" className="grid h-[42px] w-full grid-cols-2 overflow-hidden rounded-[7px] border border-border">
          <span role="radio" aria-checked="true" className="flex items-center justify-center bg-surface-selected px-3 text-sm text-foreground">Automatic</span>
          <span role="radio" aria-checked="false" className="flex items-center justify-center px-3 text-sm text-secondary">Manual</span>
        </div>
        <p className="text-[13px] text-secondary">One run opens an issue, commits on chore/&lt;issue&gt;-&lt;slug&gt; from the git-flow base, audits git-flow and opens the pull request, then waits on its CI and merges it once CI is green, the reviews are in and git-flow passes. A gate that refuses stops the run at that step with the reason and leaves the pull request open; the rest is then yours.</p>
        <div className="space-y-2 rounded-md border border-border p-3">
          <span className="flex items-center gap-2"><span aria-hidden className="flex size-4 items-center justify-center rounded-[4px] bg-foreground text-primary-foreground"><Check className="size-3" strokeWidth={3} /></span>Then release (patch)</span>
          <div className="space-y-1.5">
            <div className="text-xs text-secondary">and deploy to</div>
            <div className="flex h-9 items-center gap-2 rounded-md border border-border bg-background pl-3 pr-2.5"><span className="min-w-0 flex-1 truncate">dev</span><ChevronDown className="size-4 text-secondary" strokeWidth={1.75} /></div>
            <p className="text-xs text-secondary">The release is cut from the base branch once the pull request is merged; the deploy to dev starts once its readiness passes.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1">
          {FILES.map((f) => <span key={f} className="inline-flex h-5 items-center rounded border border-border bg-background px-1.5 font-mono text-[11px]">{f}</span>)}
        </div>
      </div>
      <div className="flex flex-wrap justify-end gap-2 border-t border-border px-4 py-3">
        <span className="inline-flex h-9 items-center rounded-md px-4 text-sm text-secondary">Cancel</span>
        <span className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">Apply and merge</span>
      </div>
    </div>
  );
}
