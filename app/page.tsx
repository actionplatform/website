import { ArrowRight, BarChart3, Boxes, Cloud, GitBranch, GitMerge, KeyRound, NotebookPen, Package, PackageCheck, Puzzle, Radar, Rocket, Scale, ShieldCheck, Sparkles, Tag, Terminal, UserCheck, Users } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import {
  AdoptionScreen,
  AiSettingsScreen,
  AppOverviewScreen,
  ApprovalDetailScreen,
  ApprovalsScreen,
  CalendarScreen,
  ChangeRunDialog,
  ChangeRunScreen,
  ConnectScreen,
  ContextScreen,
  DeliveryScreen,
  DemoPanel,
  DeploymentsTableScreen,
  FixWithAiDialog,
  LandingHeader,
  OverviewScreen,
  ProjectsScreen,
  ProtectionDefaultScreen,
  ProtectionScreen,
  QualityReportScreen,
  QueuedScreen,
  RegistryScreen,
  ReleasesScreen,
  Reveal,
  RiskScreen,
  RolesScreen,
  RolloutScreen,
  SecurityScreen,
  TargetsScreen,
  TeamScreen,
  TerminalDemo,
} from "@/features/landing";

const STRIP = [
  { icon: Boxes, title: "Golden paths", text: "50 templates, one set of rules" },
  { icon: Rocket, title: "Rollouts", text: "Canary, blue-green, rolling" },
  { icon: ShieldCheck, title: "Security", text: "Fixed means deployed" },
  { icon: BarChart3, title: "DORA metrics", text: "Delivery and risk per team" },
];

const FEATURES = [
  { icon: Boxes, title: "Golden paths", text: "50 templates for web, worker, job, library, CLI, docs, static, mobile and desktop, in Python, Node.js, Go, Java, Kotlin, Ruby, PHP, Rust, C#, Elixir, Scala and Swift." },
  { icon: GitBranch, title: "Git-flow, enforced", text: "Branch kinds, Conventional Commits and protected branches checked by hooks, CI and the platform, and enforced on the code host itself as branch protection. Merges into main come back to develop on their own." },
  { icon: Tag, title: "Releases", text: "Versions, changelog and tags from the web, the CLI or an agent; readiness is checked at the release tag. AI drafts the release notes when you ask." },
  { icon: Rocket, title: "Rollouts", text: "Canary, blue-green, rolling, recreate or shadow. The deployment page shows the traffic split and every step with its log. Deploys to different scopes run in parallel." },
  { icon: Cloud, title: "Deploy targets", text: "AWS Lambda with one overlay for every language, PHP, Rust and C# included; AWS Amplify for static sites; Docker and Dokploy. A template a cloud cannot serve says why." },
  { icon: GitMerge, title: "Change runs", text: "Apply a deploy overlay or pending changes from the web: issue, branch, PR, CI, merge, then release and deploy. Automatic, or Manual to stop at the PR." },
  { icon: ShieldCheck, title: "Security", text: "OSV scans for Python, Node.js, Go, Rust, PHP, Ruby, Java, .NET, Elixir and Swift lockfiles, split into runtime and dev. Fixed once the fix is deployed." },
  { icon: Sparkles, title: "Fix with AI", text: "An agent fixes a finding or a failed run on a draft PR, lets your CI test it and tries up to 3 times. It never merges. Runs on the organization's own API key." },
  { icon: BarChart3, title: "Management dashboard", text: "Today, Overview, Delivery and Risk: DORA metrics, a project scorecard, fix deadlines and governance, scoped to the projects of your teams." },
  { icon: Package, title: "Registry", text: "Skills, plugins and assets your organization publishes, each scored for quality by a lint, with the targets it installs to: Claude, Codex or an export for ChatGPT." },
  { icon: UserCheck, title: "Approvals and freezes", text: "A policy decides which deploys, releases, merges and settings changes wait for an approval, and who gives it. Freeze windows hold production deploys; a hotfix release waits for an approval." },
  { icon: NotebookPen, title: "Context", text: "Short Markdown notes kept on the platform for a project or an app, searchable by title, body and tag, and read or written by an agent through the context tools." },
  { icon: Radar, title: "Observability", text: "Logs, metrics, traces and alerts of a deployed app, read by an agent through MCP tools." },
  { icon: Users, title: "Per-team roles", text: "Owner, admin or member in the organization; viewer, developer, deployer or maintainer in a team. A project belongs to one team, and only its members see it." },
  { icon: PackageCheck, title: "Adopt what exists", text: "Guided install for existing repositories, with AI suggestions for each app's settings. Change the settings of installed apps, and move an app between projects with its history." },
  { icon: Terminal, title: "CLI and MCP", text: "A CLI grouped by context, on PyPI and on Windows. The remote MCP server (0.82.0) groups its tools by domain: hub, context, observability, insights, change runs, Fix with AI and more. capabilities lists them, and feedback_send reports a problem with the platform itself." },
];

const STEPS = [
  { n: "01", title: "Run it yourself", text: "One command installs the platform on an Ubuntu or Debian host: Postgres, the API, the workers and the web app. Apache 2.0, nothing to license." },
  { n: "02", title: "Connect and bring your repos", text: "GitHub, GitLab or Bitbucket, your CI and your cloud. Create apps from a template or install the platform on the repositories you have." },
  { n: "03", title: "Release, roll out, measure", text: "Cut a release, roll it out to a scope, and watch delivery and risk on the dashboard. Roll back from the web, the CLI or MCP." },
];

const container = "mx-auto w-full max-w-[1400px] px-5 md:px-8";

function Heading({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <Reveal>
      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{kicker}</div>
      <h2 className="mt-3 max-w-[24ch] text-[28px] font-semibold leading-tight tracking-tight md:text-4xl">{title}</h2>
      {children && <p className="mt-3 max-w-[60ch] text-secondary">{children}</p>}
    </Reveal>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingHeader />

      <main>
        <section className={`${container} grid grid-cols-1 items-center gap-10 pb-12 pt-10 lg:grid-cols-[minmax(0,11fr)_minmax(0,10fr)] lg:gap-12 lg:pb-16 lg:pt-16`}>
          <Reveal>
            <span className="inline-flex h-7 items-center rounded-full border border-border px-3 font-mono text-xs text-secondary">Action Platform · open source · Apache 2.0</span>
            <h1 className="mt-5 max-w-[17ch] text-[38px] font-semibold leading-[1.08] tracking-tight md:text-[52px] xl:text-[60px]">The open source IDP.</h1>
            <p className="mt-5 max-w-[54ch] text-base leading-7 text-secondary md:text-lg">Golden paths like big tech: templates, enforced git-flow, tagged releases, progressive rollouts, security that counts what is deployed and DORA metrics per team. From the web, the CLI or an AI agent over MCP, on your own servers.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/docs/start_getting_started/" className="sm:w-auto"><Button size="lg" className="h-12 w-full whitespace-nowrap sm:w-auto">Get started <ArrowRight className="size-4" strokeWidth={2} /></Button></Link>
              <a href="https://github.com/actionplatform/action-platform" target="_blank" rel="noopener noreferrer" className="sm:w-auto"><Button size="lg" variant="outline" className="h-12 w-full whitespace-nowrap sm:w-auto">View on GitHub</Button></a>
            </div>
            <p className="mt-4 text-[13px] text-muted-foreground">Self-hosted in one command · IDP without vendor lock-in</p>
          </Reveal>
          <Reveal delay={120} className="min-w-0">
            <DemoPanel />
          </Reveal>
        </section>

        <section className="border-y border-border">
          <div className={container}>
            <ul className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {STRIP.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className={`flex items-center gap-3 py-4 sm:py-5 lg:px-6 ${i === 0 ? "lg:pl-0" : ""} ${i === STRIP.length - 1 ? "lg:pr-0" : ""}`}>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border"><Icon className="size-4 text-secondary" strokeWidth={1.5} /></span>
                  <span className="min-w-0"><span className="block text-sm font-medium">{title}</span><span className="block truncate text-[13px] text-secondary">{text}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="product" className={`${container} pt-12 md:pt-16`}>
          <Heading kicker="One platform" title="Everything between idea and production.">The same rules whether a human clicks, a script runs or an agent decides.</Heading>
          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={(i % 4) * 60}>
                <article className="h-full rounded-xl border border-border bg-surface p-5 transition-colors hover:border-border-hover">
                  <div className="flex size-10 items-center justify-center rounded-lg border border-[#303030]"><Icon className="size-5 text-secondary" strokeWidth={1.5} /></div>
                  <h3 className="mt-4 text-base font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-secondary">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="insights" className={`${container} pt-16 md:pt-24`}>
          <Heading kicker="Management dashboard" title="Delivery and risk, measured from what really shipped.">Overview, Delivery and Risk sit next to Today on the Dashboard and on every project, over 7, 30 or 90 days. The numbers come from deployments, releases, CI runs, Security findings, the git-flow rules and Adoption. Each person sees the projects of their teams; only owners and admins compare teams.</Heading>
          <Reveal delay={120} className="mt-8"><OverviewScreen /></Reveal>
          <Reveal className="mt-4"><DeliveryScreen /></Reveal>
          <Reveal className="mt-4"><RiskScreen /></Reveal>
        </section>

        <section id="app" className={`${container} pt-16 md:pt-24`}>
          <Heading kicker="Apps" title="One overview per app, with its notes next to it.">The Overview shows the branch, version, latest tag and deploy targets, the repository health, the current branch with its CI run and pull request, the recent deployments and releases, and a Readiness panel: branch protection, deploy approval and the freeze windows that reach the app. The Context tab keeps short Markdown notes for the app or its project, with search and tags.</Heading>
          <Reveal delay={120} className="mt-8"><AppOverviewScreen /></Reveal>
          <Reveal className="mt-4"><ContextScreen /></Reveal>
        </section>

        <section id="registry" className={`${container} pt-16 md:pt-24`}>
          <Heading kicker="Registry" title="Skills, plugins and assets, scored before they ship.">The Registry lists what your organization publishes. Each package shows its kind, version, scope, a quality score and the targets it installs to. Lint a folder before you publish: a rule that blocks stops the publish, advice only lowers the score, and every finding says how to fix it. Skills, plugins and assets can be searched, published and installed by an agent too.</Heading>
          <Reveal delay={120} className="mt-8"><RegistryScreen /></Reveal>
          <Reveal className="mt-4"><QualityReportScreen /></Reveal>
        </section>

        <section id="governance" className={`${container} pt-16 md:pt-24`}>
          <Heading kicker="Approvals, freezes and protection" title="Who decides, when production is closed, what the host enforces.">An approval policy says which actions wait for a decision: deploys, rollbacks, releases, merges, team membership and app settings. Approvers are named by team role, and each request shows the readiness checks and the dry run it will run. The Calendar shows production deploys next to the freeze windows that hold them; a hotfix release still goes out, after an approval. Branch protection puts git-flow on the code host itself, rule by rule, and says which ones the host really enforces.</Heading>
          <div className="mt-8 grid grid-cols-1 gap-4 xl:grid-cols-2">
            <Reveal><ApprovalsScreen /></Reveal>
            <Reveal delay={120}><CalendarScreen /></Reveal>
          </div>
          <Reveal className="mt-4"><ApprovalDetailScreen /></Reveal>
          <Reveal className="mt-4"><ProtectionScreen /></Reveal>
          <Reveal className="mt-4"><ProtectionDefaultScreen /></Reveal>
        </section>

        <section id="deploy" className={`${container} pt-16 md:pt-24`}>
          <Heading kicker="Deploy" title="Every deploy ships a release, step by step.">Readiness is evaluated at the release tag, and the worker ships that tag with credentials for that app alone. Pick canary, blue-green, rolling, recreate or shadow; the deployment page shows the traffic each version receives, read from the provider when it can tell, and every step with its log. A deploy to a scope held by a rollout waits and says so, while other scopes deploy in parallel.</Heading>
          <Reveal delay={120} className="mt-8"><RolloutScreen /></Reveal>
          <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
            <Reveal><DeploymentsTableScreen /></Reveal>
            <Reveal delay={120}><QueuedScreen /></Reveal>
          </div>
          <Reveal className="mt-4"><TargetsScreen /></Reveal>
          <Reveal delay={100} className="mt-4 overflow-hidden rounded-xl border border-border bg-surface">
            <div className="flex h-10 items-center gap-2 border-b border-border px-4">
              <span className="size-2.5 rounded-full bg-[#2a2a2a]" /><span className="size-2.5 rounded-full bg-[#2a2a2a]" /><span className="size-2.5 rounded-full bg-[#2a2a2a]" />
              <span className="ml-2 font-mono text-xs text-muted-foreground">terminal</span>
            </div>
            <TerminalDemo />
          </Reveal>
        </section>

        <section id="changes" className={`${container} pt-16 md:pt-24`}>
          <Heading kicker="Change runs and back-merge" title="From a setting to production, through git-flow.">Apply a deploy overlay or pending changes from the web. Automatic opens the issue, the branch and the pull request, waits on CI, merges once the gates pass, then can release and deploy. Manual stops at the pull request. After a merge into main or a stable release, the platform brings main back into develop, and refuses a release from develop until it is in.</Heading>
          <div className="mt-8 grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <Reveal><ChangeRunScreen /></Reveal>
            <Reveal delay={120}><ChangeRunDialog /></Reveal>
          </div>
        </section>

        <section id="security" className={`${container} pt-16 md:pt-24`}>
          <Heading kicker="Security and Fix with AI" title="Fix first what runs in production.">Lockfiles are scanned against OSV on every push that changes one, plus a daily sweep. Fixes are ordered: in production first, then fix available, then severity; a dev-only dependency never runs in production. Open fix PR bumps the version with the lockfile regenerated. Fix with AI takes on what a bump cannot fix, or works on the fix pull request already open. A vulnerability is fixed only once the release with the fix is deployed.</Heading>
          <Reveal delay={120} className="mt-8"><SecurityScreen /></Reveal>
          <div className="mt-4 grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
            <Reveal><FixWithAiDialog /></Reveal>
            <Reveal delay={120}><AiSettingsScreen /></Reveal>
          </div>
        </section>

        <section id="access" className={`${container} pt-16 md:pt-24`}>
          <Heading kicker="Access" title="Roles per team, projects owned by a team.">An organization role decides who manages the organization; a team role decides what each person does on that team&apos;s projects. Members see only their teams&apos; projects, and every call from the web, the CLI or MCP goes through the same check.</Heading>
          <Reveal delay={120} className="mt-8"><TeamScreen /></Reveal>
          <Reveal className="mt-4"><RolesScreen /></Reveal>
        </section>

        <section className={`${container} pt-16 md:pt-24`}>
          <Heading kicker="Adopt and connect" title="Bring what you have. See what works.">Install the platform on existing repositories in four steps, with every plan previewed before any pull request opens. Connect shows the real state of each integration, tested on demand.</Heading>
          <div className="mt-8 grid grid-cols-1 gap-4 xl:grid-cols-2">
            <Reveal><AdoptionScreen /></Reveal>
            <Reveal delay={120}><ConnectScreen /></Reveal>
          </div>
        </section>

        <section className={`${container} pt-16 md:pt-24`}>
          <Heading kicker="Three steps" title="Install, connect, ship." />
          <ol className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <li className="h-full rounded-xl border border-border bg-surface p-5">
                  <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
                  <h3 className="mt-2 text-base font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-secondary">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Reveal><ProjectsScreen /></Reveal>
            <Reveal delay={120}><ReleasesScreen /></Reveal>
          </div>
        </section>

        <section className={`${container} pt-16 md:pt-24`}>
          <Reveal className="flex flex-col items-start gap-6 rounded-xl border border-border bg-surface p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="w-full min-w-0 max-w-xl">
              <div className="flex items-center gap-2 text-secondary"><Scale className="size-4" strokeWidth={1.75} /><span className="text-sm">Apache 2.0 · self-hosted</span></div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">An IDP without vendor lock-in.</h2>
              <p className="mt-2 text-secondary">The whole platform is open source. One command installs it on an Ubuntu or Debian host, with a Let&apos;s Encrypt certificate when you give it a domain; your repositories, pipelines and cloud accounts stay yours.</p>
              <pre className="mt-4 overflow-x-auto rounded-md border border-border bg-background px-3 py-2.5 font-mono text-xs text-foreground">curl -fsSL https://raw.githubusercontent.com/actionplatform/action-platform/master/deploy/install.sh | sudo sh</pre>
            </div>
            <Link href="/docs/start_self_hosting/" className="w-full md:w-auto"><Button size="lg" variant="outline" className="h-12 w-full whitespace-nowrap md:w-auto">Self-hosting guide <ArrowRight className="size-4" strokeWidth={2} /></Button></Link>
          </Reveal>
        </section>

        <section className={`${container} py-16 md:py-24`}>
          <Reveal className="flex flex-col items-start gap-6 rounded-xl border border-border bg-surface p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-secondary"><KeyRound className="size-4" strokeWidth={1.75} /><span className="text-sm">No cloud key on the platform</span></div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">Your account decides who deploys what.</h2>
              <p className="mt-2 text-secondary">One CloudFormation stack per organization adds an OIDC provider and the ActionPlatformDeploy role to your AWS account. The platform signs a token; a session tag scopes the credentials to one app, and they expire in an hour.</p>
            </div>
            <a href="https://github.com/actionplatform/apx-aws-lambda" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto"><Button size="lg" variant="outline" className="h-12 w-full whitespace-nowrap md:w-auto"><Puzzle className="size-4" strokeWidth={1.75} /> How the AWS connection works</Button></a>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
