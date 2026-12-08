import { SiteFooter } from "@/components/site-footer";
import { Markdown } from "@/features/docs/markdown";
import { LandingHeader } from "@/features/landing";

export function LegalPage({ source }: { source: string }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingHeader />

      <main className="legal mx-auto w-full max-w-[1400px] px-5 py-10 md:px-8 md:py-16">
        <Markdown source={source} />
      </main>

      <SiteFooter />
    </div>
  );
}
