import { ArrowRight, Boxes, Cloud, GitBranch, KeyRound, PackageCheck, Plug, Puzzle, Rocket, ShieldCheck, Tag, Terminal } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { AdoptionScreen, ConnectScreen, DemoPanel, DeploymentsScreen, LandingHeader, ProjectsScreen, ReleasesScreen, Reveal, SecurityScreen, TerminalDemo } from "@/features/landing";

const STRIP = [
  { icon: Boxes, title: "Templates", text: "Start with best practices" },
  { icon: GitBranch, title: "Git flow", text: "Built-in branching and versioning" },
  { icon: Tag, title: "Releases", text: "Automate from commit to release" },
  { icon: Cloud, title: "Deployments", text: "Strategies, targets, live logs" },
];

const FEATURES = [
  { icon: Boxes, title: "Templates", text: "49 templates across web, worker, library, CLI, docs, mobile and desktop, in Python, Node.js, Go, Java, Kotlin, Ruby, PHP, Rust and more." },
  { icon: GitBranch, title: "Git-flow, enforced", text: "Branch kinds, conventional commits and protected branches checked by hooks, CI and the platform alike." },
  { icon: Tag, title: "Releases", text: "Versions, changelog and tags cut from the platform, the CLI or an AI agent. Readiness is checked at the release tag before anything ships." },
  { icon: PackageCheck, title: "Guided install", text: "Bring existing repositories on in four steps: pick apps, set type, language and CI, review each plan, then open the pull requests." },
  { icon: Plug, title: "Connection status", text: "Every integration shows Connected, Not authorized or Error, with a Test button. AWS uses an OIDC role in your own account, so no key is stored." },
  { icon: Cloud, title: "Multiple deploy targets", text: "An app can deploy to several targets: AWS Lambda, Dokploy, or a pipeline dispatched to GitHub Actions or Jenkins, with a pipelines view of every run." },
  { icon: Rocket, title: "Deploy strategies", text: "Recreate, rolling, blue-green, canary or shadow per deploy. Blue-green takes a block size, an interval and monitoring. Every step has a live log." },
  { icon: ShieldCheck, title: "Security", text: "Project-wide vulnerabilities ranked fix first: in production, fix available, then severity. Open the fix pull request on GitHub, GitLab or Bitbucket." },
  { icon: Puzzle, title: "Plugins", text: "Deploy targets, overlays, tools and who has access to each service, as Python packages; the platform draws their settings from what they declare." },
  { icon: Terminal, title: "CLI, MCP and Windows", text: "The CLI is on PyPI and works on Windows with Git for Windows. The MCP server lets Claude Code, Codex or Cursor run projects, releases and deploys." },
];

const STEPS = [
  { n: "01", title: "Connect your Git host", text: "GitHub, GitLab or Bitbucket — the platform pushes and releases as your organization." },
  { n: "02", title: "Create an app from a template", text: "Pick the stack, the cloud overlay and the CI; the repository is born with git-flow, quality checks and a health route. Or install on an existing one." },
  { n: "03", title: "Release, then deploy", text: "Cut 0.0.1 from main, deploy it to a scope. Tear down from the web; roll back and diagnose from the CLI or MCP." },
];

const container = "mx-auto w-full max-w-[1400px] px-5 md:px-8";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingHeader />

      <main>
        <section className={`${container} grid grid-cols-1 items-center gap-10 pb-12 pt-10 lg:grid-cols-[minmax(0,11fr)_minmax(0,10fr)] lg:gap-12 lg:pb-16 lg:pt-16`}>
          <Reveal>
            <span className="inline-flex h-7 items-center rounded-full border border-border px-3 font-mono text-xs text-secondary">open source · self-hosted</span>
            <h1 className="mt-5 max-w-[16ch] text-[38px] font-semibold leading-[1.08] tracking-tight md:text-[52px] xl:text-[60px]">Action Platform</h1>
            <p className="mt-5 max-w-[52ch] text-base leading-7 text-secondary md:text-lg">Create, version, release, secure and deploy every project with the same rules—from the web, the CLI or an AI agent over MCP.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/docs/start_getting_started/" className="sm:w-auto"><Button size="lg" className="h-12 w-full whitespace-nowrap sm:w-auto">Get started <ArrowRight className="size-4" strokeWidth={2} /></Button></Link>
              <a href="https://github.com/actionplatform/action-platform" target="_blank" rel="noopener noreferrer" className="sm:w-auto"><Button size="lg" variant="outline" className="h-12 w-full whitespace-nowrap sm:w-auto">View on GitHub</Button></a>
            </div>
            <p className="mt-4 text-[13px] text-muted-foreground">Open source · No vendor lock-in</p>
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
          <Reveal>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">One workflow</div>
            <h2 className="mt-3 max-w-[22ch] text-[28px] font-semibold leading-tight tracking-tight md:text-4xl">Everything between idea and production.</h2>
            <p className="mt-3 max-w-[56ch] text-secondary">The same rules whether a human clicks, a script runs or an agent decides.</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-5">
            {FEATURES.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 60}>
                <article className="h-full rounded-xl border border-border bg-surface p-5 transition-colors hover:border-border-hover">
                  <div className="flex size-10 items-center justify-center rounded-lg border border-[#303030]"><Icon className="size-5 text-secondary" strokeWidth={1.5} /></div>
                  <h3 className="mt-4 text-base font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-secondary">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className={`${container} pt-16 md:pt-24`}>
          <Reveal>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Deploy</div>
            <h2 className="mt-3 max-w-[22ch] text-[28px] font-semibold leading-tight tracking-tight md:text-4xl">Every deploy ships a release.</h2>
            <p className="mt-3 max-w-[56ch] text-secondary">Readiness is evaluated at the release tag, and the worker ships that tag from an isolated checkout with credentials for that app alone. An app can have several targets, some run by the platform and some dispatched to GitHub Actions or Jenkins. Pick a strategy, follow the live log of each step, and the history says what ran, when, by whom.</p>
          </Reveal>
          <Reveal delay={120} className="mt-8"><DeploymentsScreen /></Reveal>
          <Reveal delay={100} className="mt-4 overflow-hidden rounded-xl border border-border bg-surface">
            <div className="flex h-10 items-center gap-2 border-b border-border px-4">
              <span className="size-2.5 rounded-full bg-[#2a2a2a]" /><span className="size-2.5 rounded-full bg-[#2a2a2a]" /><span className="size-2.5 rounded-full bg-[#2a2a2a]" />
              <span className="ml-2 font-mono text-xs text-muted-foreground">terminal</span>
            </div>
            <TerminalDemo />
          </Reveal>
        </section>

        <section className={`${container} pt-16 md:pt-24`}>
          <Reveal>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Security</div>
            <h2 className="mt-3 max-w-[22ch] text-[28px] font-semibold leading-tight tracking-tight md:text-4xl">Fix first what runs in production.</h2>
            <p className="mt-3 max-w-[56ch] text-secondary">Lockfiles are scanned against OSV on every push that changes one, plus a daily sweep. The Security tab orders fixes: in production first, then fix available, then severity. Open a fix pull request on GitHub, GitLab or Bitbucket with the lockfile regenerated for npm, pnpm, yarn, poetry or uv, or copy a fix prompt for Claude, Codex, Gemini or any coding agent. A vulnerability is fixed only once the release with the fix is deployed.</p>
          </Reveal>
          <Reveal delay={120} className="mt-8"><SecurityScreen /></Reveal>
        </section>

        <section className={`${container} pt-16 md:pt-24`}>
          <Reveal>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Adopt and connect</div>
            <h2 className="mt-3 max-w-[22ch] text-[28px] font-semibold leading-tight tracking-tight md:text-4xl">Bring what you have. See what works.</h2>
            <p className="mt-3 max-w-[56ch] text-secondary">Install the platform on existing repositories in four steps, with every plan previewed before any pull request opens. Connect shows the real state of each integration, tested on demand.</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 xl:grid-cols-2">
            <Reveal><AdoptionScreen /></Reveal>
            <Reveal delay={120}><ConnectScreen /></Reveal>
          </div>
        </section>

        <section className={`${container} pt-16 md:pt-24`}>
          <Reveal>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Three steps</div>
            <h2 className="mt-3 max-w-[22ch] text-[28px] font-semibold leading-tight tracking-tight md:text-4xl">Connect, create, ship.</h2>
          </Reveal>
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

        <section className={`${container} py-16 md:py-24`}>
          <Reveal className="flex flex-col items-start gap-6 rounded-xl border border-border bg-surface p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-secondary"><KeyRound className="size-4" strokeWidth={1.75} /><span className="text-sm">No cloud key on the platform</span></div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">Your account decides who deploys what.</h2>
              <p className="mt-2 text-secondary">One CloudFormation stack per organization adds an OIDC provider and the ActionPlatformDeploy role to your AWS account. The platform signs a token; a session tag scopes the credentials to one app, and they expire in an hour.</p>
            </div>
            <a href="https://github.com/actionplatform/apx-aws-lambda" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto"><Button size="lg" variant="outline" className="h-12 w-full whitespace-nowrap md:w-auto"><Rocket className="size-4" strokeWidth={1.75} /> How the AWS connection works</Button></a>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className={`${container} flex flex-col gap-3 py-8 text-sm text-secondary md:flex-row md:items-center md:justify-between`}>
          <div className="flex items-center gap-2"><Logo className="size-4" /><span>action-platform</span></div>
          <div className="flex flex-wrap gap-4">
            <Link href="/docs/" className="hover:text-foreground">Docs</Link>
            <a href="https://github.com/actionplatform" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">GitHub</a>
            <a href="https://pypi.org/project/action-platform/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">PyPI</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
