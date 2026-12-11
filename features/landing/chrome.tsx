import { ArrowLeft, CalendarDays, ClipboardCheck, Cloud, ExternalLink, FolderGit2, GitBranch, LayoutDashboard, LayoutTemplate, MoreHorizontal, NotebookPen, Package, PanelLeftClose, Plug, RefreshCw, Rocket, Scale, Settings, Shield, Target, Users, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

type Destination = { label: string; short: string; icon: LucideIcon; group: string };

const DESTINATIONS: Destination[] = [
  { label: "Dashboard", short: "Home", icon: LayoutDashboard, group: "Workspace" },
  { label: "Projects", short: "Projects", icon: FolderGit2, group: "Workspace" },
  { label: "Templates", short: "Templates", icon: LayoutTemplate, group: "Workspace" },
  { label: "Registry", short: "Registry", icon: Package, group: "Workspace" },
  { label: "Approvals", short: "Approvals", icon: ClipboardCheck, group: "Governance" },
  { label: "Policies", short: "Policies", icon: Scale, group: "Governance" },
  { label: "Calendar", short: "Calendar", icon: CalendarDays, group: "Governance" },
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
  { label: "Context", icon: NotebookPen },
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

export function AppPanel({ project, app, active }: { project: string; app: string; active: string }) {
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

export function AppHeader({ project, app, labels, synced = "Last synced 4 min ago" }: { project: string; app: string; labels: string[]; synced?: string }) {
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

export function PageTitle({ title, description, badge, actions }: { title: string; description?: string; badge?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <div className="text-[28px] font-semibold leading-9 md:text-[34px] md:leading-[42px]">{title}</div>
          {badge}
        </div>
        {description && <p className="mt-1 max-w-[70ch] text-[15px] text-secondary">{description}</p>}
      </div>
      {actions}
    </header>
  );
}

export function Tabs({ label, tabs, active }: { label: string; tabs: string[]; active: string }) {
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
