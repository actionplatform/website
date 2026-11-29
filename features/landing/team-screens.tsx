import { ArrowLeft, ArrowUpRight, Check, ChevronDown, FolderGit2, Info, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Panel, PanelHeader } from "@/components/ui/panel";
import { Frame, Tabs } from "./chrome";

const MEMBERS = [
  { name: "Fernando", email: "fernando@acme.example", role: "Maintainer" },
  { name: "Ana", email: "ana@acme.example", role: "Deployer" },
  { name: "Bruno", email: "bruno@acme.example", role: "Developer" },
  { name: "Carla", email: "carla@acme.example", role: "Viewer" },
];

const PROJECTS = [{ name: "shop", slug: "shop" }, { name: "mobile", slug: "mobile" }];

const HEAD = "h-9 px-3 first:pl-4 last:pr-4 text-left align-middle text-xs font-medium whitespace-nowrap text-secondary";
const CELL = "px-3 py-2 align-middle whitespace-nowrap first:pl-4 last:pr-4";

function Header() {
  return (
    <>
      <div className="text-[28px] font-semibold leading-9 md:text-[34px] md:leading-[42px]">Team</div>
      <p className="mb-4 mt-1 text-[15px] text-secondary">Who is in the organization, what they can reach and what is signed in as them.</p>
    </>
  );
}

export function TeamScreen() {
  return (
    <Frame active="Team" title="Team · Platform">
      <Header />
      <Tabs label="Team" tabs={["Members", "Teams", "Access", "Sessions"]} active="Teams" />
      <div className="mb-5">
        <span className="inline-flex items-center gap-1.5 text-sm text-secondary"><ArrowLeft className="size-3.5" strokeWidth={1.75} /> Teams</span>
        <div className="mt-2 text-[18px] font-semibold">Platform</div>
        <p className="text-sm text-secondary">Runs the shop and mobile projects.</p>
      </div>
      <div className="grid grid-cols-1 items-start gap-4 2xl:grid-cols-2">
        <Panel>
          <PanelHeader title={<>Members <Badge className="h-5 px-1.5 text-[11px]">4</Badge></>} aside={<span className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-sm"><Plus className="size-3.5" strokeWidth={2} />Add member</span>} />
          <div className="overflow-x-auto">
            <table className="w-full text-sm" aria-label="Members">
              <thead><tr><th scope="col" className={HEAD}>Member</th><th scope="col" className={`${HEAD} hidden md:table-cell`}>Email</th><th scope="col" className={HEAD}>Team role</th></tr></thead>
              <tbody className="divide-y divide-border-subtle border-t border-border-subtle">
                {MEMBERS.map((m) => (
                  <tr key={m.name}>
                    <td className={CELL}><span className="flex items-center gap-2"><span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border text-[11px] font-semibold uppercase">{m.name.slice(0, 2)}</span><span className="font-medium">{m.name}</span></span></td>
                    <td className={`${CELL} hidden text-secondary md:table-cell`}>{m.email}</td>
                    <td className={CELL}><span className="flex h-8 w-32 items-center gap-2 rounded-md border border-border bg-background pl-3 pr-2.5 text-[13px]"><span className="flex-1">{m.role}</span><ChevronDown className="size-4 text-secondary" strokeWidth={1.75} /></span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel>
          <PanelHeader title={<>Projects <Badge className="h-5 px-1.5 text-[11px]">2</Badge></>} aside={<span className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-sm"><Plus className="size-3.5" strokeWidth={2} />Assign project</span>} />
          <table className="w-full text-sm" aria-label="Projects">
            <thead><tr><th scope="col" className={HEAD}>Project</th><th scope="col" className={`${HEAD} hidden md:table-cell`}>Slug</th><th scope="col" className={`${HEAD} text-right`}>Actions</th></tr></thead>
            <tbody className="divide-y divide-border-subtle border-t border-border-subtle">
              {PROJECTS.map((p) => (
                <tr key={p.name}>
                  <td className={CELL}><span className="flex items-center gap-2"><FolderGit2 className="size-4 text-secondary" strokeWidth={1.75} /><span className="font-medium">{p.name}</span></span></td>
                  <td className={`${CELL} hidden font-mono text-secondary md:table-cell`}>{p.slug}</td>
                  <td className={`${CELL} text-right`}><ArrowUpRight className="ml-auto size-4 text-secondary" strokeWidth={1.75} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>
    </Frame>
  );
}

const ROLES = ["Owner", "Admin", "Member", "Maintainer", "Deployer", "Developer", "Viewer"];

const PERMISSIONS: [string, string, string[]][] = [
  ["org.manage", "Manage members, teams, code hosts and settings", ["Owner", "Admin"]],
  ["team.manage", "Add and remove a team's members and change their team role", ["Owner", "Admin", "Maintainer"]],
  ["project.manage", "Create and delete projects, add and remove apps", ["Owner", "Admin", "Maintainer"]],
  ["app.release", "Create releases, deploy and merge pull requests", ["Owner", "Admin", "Maintainer", "Deployer"]],
  ["app.configure", "Edit configuration, deploy target, services and commit", ["Owner", "Admin", "Maintainer", "Deployer", "Developer"]],
  ["app.flow", "Start branches, check out, push and open pull requests", ["Owner", "Admin", "Maintainer", "Deployer", "Developer"]],
  ["app.sync", "Sync workspaces with the code host", ["Owner", "Admin", "Maintainer", "Deployer", "Developer"]],
];

export function RolesScreen() {
  return (
    <Panel>
      <PanelHeader
        title={<>Roles and permissions <Info className="size-3.5 shrink-0 text-muted-foreground" strokeWidth={1.75} aria-hidden /></>}
        description="What each organization role and team role can do. A member acts on a project with their role in the team that owns it."
        aside={<Badge className="h-6 shrink-0 px-2.5">7 roles</Badge>}
      />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] table-fixed text-sm" aria-label="Roles and permissions">
          <colgroup><col style={{ width: "44%" }} />{ROLES.map((r) => <col key={r} style={{ width: "8%" }} />)}</colgroup>
          <thead><tr><th scope="col" className={HEAD}>Permission</th>{ROLES.map((r) => <th key={r} scope="col" className={`${HEAD} text-center`}>{r}</th>)}</tr></thead>
          <tbody className="divide-y divide-border-subtle border-t border-border-subtle">
            {PERMISSIONS.map(([id, text, allowed]) => (
              <tr key={id}>
                <td className={`${CELL} overflow-hidden text-ellipsis`}><span className="font-mono text-[13px]">{id}</span> <span className="text-[13px] text-secondary">{text}</span></td>
                {ROLES.map((r) => <td key={r} className={`${CELL} text-center`}>{allowed.includes(r) ? <Check aria-label="allowed" className="mx-auto size-4" strokeWidth={2.5} /> : <span aria-label="not allowed" className="text-muted-foreground">—</span>}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
