"use client";

import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const searchParams = useSearchParams();
  const requestedPath = searchParams.get("callbackUrl") ?? "";
  const callbackUrl = /^\/admin(?:\/|$)/.test(requestedPath) ? requestedPath : "/admin";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const result = await signIn("credentials", {
        username,
        password,
        redirect: false,
      });
      if (result?.error) {
        setError("Invalid username or password.");
        return;
      }
      window.location.href = callbackUrl;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center px-5 bg-background text-foreground">
      <div className="w-full max-w-sm animate-fade-up">
        {/* Meta bar */}
        <div className="flex items-baseline justify-between border-b border-border pb-3 mb-10">
          <span className="text-label text-muted-foreground">CVS Charan</span>
          <span className="text-label text-muted-foreground">Admin · Sign in</span>
        </div>

        <h1 className="text-headline text-foreground mb-2">
          Access<span className="text-secondary">.</span>
        </h1>
        <p className="text-body-muted mb-10">
          Content management for the portfolio.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div>
            <label htmlFor="username" className="text-label text-muted-foreground block mb-2">
              Username
            </label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              className="w-full bg-transparent border-b border-border focus:border-foreground text-foreground py-2 outline-none transition-colors"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="text-label text-muted-foreground block mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              className="w-full bg-transparent border-b border-border focus:border-foreground text-foreground py-2 outline-none transition-colors"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary btn-lg w-full justify-center disabled:opacity-50"
          >
            {submitting ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
