import Link from "next/link";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line/80 bg-paper/90">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <Link className="font-serif text-2xl text-ink" href="/">
            Clear
          </Link>
          <nav
            aria-label="Primary"
            className="flex items-center gap-2 text-sm font-semibold text-ink/65"
          >
            <Link
              className="rounded-full px-3 py-1.5 transition hover:bg-oat/70 hover:text-ink"
              href="/"
            >
              Stories
            </Link>
            <Link
              className="rounded-full px-3 py-1.5 transition hover:bg-oat/70 hover:text-ink"
              href="/editor"
            >
              Editor
            </Link>
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}
