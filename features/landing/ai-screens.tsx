import { ChevronDown, ExternalLink, Sparkles, Square, X } from "lucide-react";
import type { ReactNode } from "react";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/panel";
import { cn } from "@/lib/utils";

const TIMELINE = ["Analyzing", "PR #214 opened", "CI running", "Attempt 2", "CI running"];

const LOG = [
  "$ fix_with_ai shop-api · security_fix_ai · CI mode",
  "read pyproject.toml, app/uploads.py, tests/test_uploads.py",
  "write app/uploads.py: stream the multipart body with a size cap",
  "commit 9b2e41c0 on bugfix/213-starlette-multipart",
  "CI failed: tests/test_uploads.py::test_limit expected 413",
  "attempt 2: commit 1f7a5d93 on bugfix/213-starlette-multipart",
  "waiting for CI on #214",
];

export function FixWithAiDialog() {
  return (
    <div role="img" aria-label="Fix with AI dialog" className="flex w-full flex-col rounded-lg border border-border bg-surface text-left">
      <div className="flex items-start justify-between gap-3 px-4 pt-4">
        <div className="min-w-0">
          <h3 className="text-base font-semibold leading-6">Fix with AI</h3>
          <p className="mt-1 text-sm text-secondary">The organization&apos;s AI agent works on the vulnerabilities the dependency bump cannot fix, reading and writing the app&apos;s files through the code host; nothing runs on the platform. The platform opens an issue and a draft pull request, the app&apos;s CI tests it, and it is marked ready for review once CI is green. When CI fails the agent tries again, 3 attempts in all. It never merges or deploys.</p>
        </div>
        <X className="mt-1 size-4 shrink-0 text-secondary" aria-hidden />
      </div>
      <div className="flex flex-col gap-3 px-4 py-4 text-sm">
        <ol aria-label="Run timeline" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]">
          {TIMELINE.map((s, i) => (
            <li key={i} className="inline-flex items-center gap-2">
              <span className={i === TIMELINE.length - 1 ? "text-foreground" : "text-secondary"}>{s}</span>
              {i < TIMELINE.length - 1 && <span aria-hidden className="text-secondary">→</span>}
            </li>
          ))}
          <li className="text-secondary">· attempt 2 of 3</li>
        </ol>
        <p>Draft pull request #214 is open and the app&apos;s CI runs on it. Nothing holds a worker meanwhile; you can close this and come back.</p>
        <section className="min-w-0">
          <div className="mb-1.5 text-xs text-secondary">Agent log</div>
          <pre className="overflow-auto whitespace-pre-wrap rounded-lg border border-border bg-background p-3 font-mono text-xs leading-5 text-secondary [overflow-wrap:anywhere]">
            {LOG.map((l, i) => <span key={i} className={cn("block", l.startsWith("$ ") && "text-foreground")}>{l}</span>)}
          </pre>
        </section>
      </div>
      <div className="flex flex-wrap justify-end gap-2 border-t border-border px-4 py-3">
        <span className="inline-flex h-9 items-center gap-1.5 rounded-md px-4 text-sm text-secondary"><Square className="size-3.5" aria-hidden />Stop</span>
        <span className="inline-flex h-9 items-center rounded-md px-4 text-sm text-secondary">Close</span>
        <span className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">Review PR #214 <ExternalLink className="size-3.5" aria-hidden /></span>
      </div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <span className="mb-1 block text-xs text-secondary">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted-foreground">{hint}</span>}
    </div>
  );
}

const input = "flex h-9 items-center gap-2 rounded-md border border-border bg-background px-3 text-sm";

export function AiSettingsScreen() {
  return (
    <Panel>
      <PanelHeader title={<><Sparkles className="size-4 text-secondary" strokeWidth={1.75} /> AI</>} description="Suggestions from a model, always shown for review before anything is applied. Off until an admin adds the organization's own API key; repository content is masked before it is sent." />
      <PanelBody className="space-y-4 text-sm">
        <div role="radiogroup" aria-label="AI" className="grid h-[42px] max-w-xs grid-cols-2 overflow-hidden rounded-[7px] border border-border">
          <span role="radio" aria-checked="true" className="flex items-center justify-center bg-surface-selected text-foreground">On</span>
          <span role="radio" aria-checked="false" className="flex items-center justify-center text-secondary">Off</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="Provider"><div className={input}><span className="flex-1">xAI Grok</span><ChevronDown className="size-4 text-secondary" strokeWidth={1.75} /></div></Field>
          <Field label="Model" hint="Empty uses grok-4.7."><div className={cn(input, "font-mono text-muted-foreground")}>grok-4.7</div></Field>
          <Field label="API key" hint="Stored, ending in 4f2c. Paste a new one to replace it."><div className={cn(input, "font-mono text-muted-foreground")}>••••••••</div></Field>
          <Field label="Monthly token limit" hint="0 means no limit."><div className={input}>2000000</div></Field>
        </div>
        <div className="space-y-2">
          <div role="radiogroup" aria-label="Fix with AI mode" className="grid h-[42px] max-w-xs grid-cols-2 overflow-hidden rounded-[7px] border border-border">
            <span role="radio" aria-checked="true" className="flex items-center justify-center bg-surface-selected text-foreground">CI</span>
            <span role="radio" aria-checked="false" className="flex items-center justify-center text-secondary">Sandbox</span>
          </div>
          <p className="text-[13px] text-secondary">CI mode: the agent reads and writes the app&apos;s files through the code host and nothing runs on the platform. The platform opens an issue and a draft pull request, the app&apos;s CI tests it, and it is marked ready for review once CI is green; when CI fails the agent tries again, 3 attempts in all.</p>
        </div>
        <p className="text-[13px] text-secondary">This month: <span className="text-foreground">184,220</span> tokens in 37 calls of 2,000,000.</p>
      </PanelBody>
    </Panel>
  );
}
