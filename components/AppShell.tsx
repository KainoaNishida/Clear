import Link from "next/link";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line/80 bg-paper/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <Link className="font-serif text-2xl text-ink" href="/">
            Clear
          </Link>
          <p className="hidden text-sm text-ink/60 sm:block">
            Contextual news reading prototype
          </p>
        </div>
      </header>
      {children}
    </div>
  );
}
