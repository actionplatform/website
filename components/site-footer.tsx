import Link from "next/link";
import { Logo } from "@/components/logo";

const container = "mx-auto w-full max-w-[1400px] px-5 md:px-8";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className={`${container} flex flex-col gap-3 py-8 text-sm text-secondary md:flex-row md:items-center md:justify-between`}>
        <div className="flex items-center gap-2"><Logo className="size-4" /><span>action-platform</span><span className="text-muted-foreground">· Apache 2.0</span></div>
        <div className="flex flex-wrap gap-4">
          <Link href="/docs/" className="hover:text-foreground">Docs</Link>
          <Link href="/privacy/" className="hover:text-foreground">Privacy</Link>
          <Link href="/terms/" className="hover:text-foreground">Terms</Link>
          <a href="https://github.com/actionplatform" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">GitHub</a>
          <a href="https://pypi.org/project/action-platform/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">PyPI</a>
        </div>
      </div>
    </footer>
  );
}
