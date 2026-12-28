import { auth } from "@/auth";
import AuthTestButton from "./AuthTestButton";
import ErrorButtons from "./ErrorsButton";

export default async function SessionPage() {
  const session = await auth();

  return (
    <div className="mt-6 space-y-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <ErrorButtons />
        <AuthTestButton />
      </div>
      <section className="mx-auto max-w-2xl px-4" aria-labelledby="session-heading">
        <h1 id="session-heading" className="mb-2 text-lg font-semibold">
          Current session
        </h1>
        {session ? (
          <pre className="overflow-x-auto rounded-lg border border-border bg-surface p-4 text-sm">
            <code>{JSON.stringify(session, null, 2)}</code>
          </pre>
        ) : (
          <p className="text-muted">You are signed out.</p>
        )}
      </section>
    </div>
  );
}
