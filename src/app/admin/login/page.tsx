"use client";

import { useActionState } from "react";
import { login } from "../actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <main className="flex min-h-screen items-center justify-center px-5">
      <form
        action={action}
        className="w-full max-w-sm rounded-2xl border border-line bg-surface p-8"
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Admin</p>
        <h1 className="mt-2 text-2xl font-semibold">Sign in</h1>
        <label className="mt-6 block text-sm text-muted" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoFocus
          autoComplete="current-password"
          className="mt-2 w-full rounded-lg border border-line bg-background px-4 py-3 outline-none focus:border-accent"
        />
        {state?.error && (
          <p role="alert" className="mt-3 text-sm text-red-400">
            {state.error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="mt-6 w-full rounded-full bg-accent py-3 font-medium text-black transition hover:brightness-110 disabled:opacity-60"
        >
          {pending ? "Checking…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
