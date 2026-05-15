import { loginEditorAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function EditorLoginPage({
  searchParams
}: {
  searchParams?: Promise<{ error?: string }>;
}) {
  const params = searchParams ? await searchParams : {};

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-5 py-10">
      <section className="rounded-lg border border-line bg-paper-soft p-6 shadow-soft">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
          Clear editor
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-ink">
          Sign in
        </h1>
        <p className="mt-3 text-sm leading-6 text-ink/65">
          Editor access protects intake, draft review, validation, and
          publishing tools.
        </p>
        {params?.error ? (
          <p className="mt-4 rounded-lg bg-oat/70 p-3 text-sm font-semibold text-ink">
            That password did not match the configured editor password.
          </p>
        ) : null}
        <form action={loginEditorAction} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm font-semibold text-ink">Password</span>
            <input
              className="mt-2 min-h-11 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-moss focus:ring-2 focus:ring-moss/20"
              name="password"
              type="password"
            />
          </label>
          <button
            className="min-h-11 w-full rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-paper-soft transition hover:bg-moss"
            type="submit"
          >
            Enter editor
          </button>
        </form>
      </section>
    </main>
  );
}
