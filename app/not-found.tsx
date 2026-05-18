import { AppShell } from "@/components/AppShell";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function NotFound() {
  return (
    <AppShell>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 px-5 py-16 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-moss">
          Not found
        </p>
        <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
          This prototype path is not available.
        </h1>
        <p className="max-w-2xl text-base leading-7 text-ink/70">
          Clear is currently focused on one user-testing story flow. Return home
          to start the available prototype.
        </p>
        <div>
          <PrimaryButton href="/">Return home</PrimaryButton>
        </div>
      </main>
    </AppShell>
  );
}
