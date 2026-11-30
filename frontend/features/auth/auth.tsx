import Link from "next/link";
import { Logo } from "@/components/common/logo";
import { mockDemoAccounts } from "./data/mock";
import { LoginForm } from "./components/login-form";
import { SignupForm } from "./components/signup-form";
import type { AuthMode } from "./types";

type AuthProps = {
  mode: AuthMode;
};

const COPY: Record<AuthMode, { title: string; subtitle: string; prompt: string; link: string; href: string }> = {
  login: {
    title: "Welcome back",
    subtitle: "Log in to rent a battery and check your charge.",
    prompt: "New to ChargeX?",
    link: "Create an account",
    href: "/signup",
  },
  signup: {
    title: "Create your account",
    subtitle: "It takes less than a minute.",
    prompt: "Already have an account?",
    link: "Log in",
    href: "/",
  },
};

export default function Auth({ mode }: AuthProps) {
  const copy = COPY[mode];

  return (
    <main className="flex flex-1 flex-col bg-canvas">
      {/* Logo only. White text on this green fails contrast. */}
      <div className="flex justify-center rounded-b-xl bg-brand-green px-4 pt-12 pb-20 sm:pt-16 sm:pb-24">
        <Logo size="lg" reversed />
      </div>

      <div className="mx-auto -mt-12 flex w-full max-w-md flex-col gap-6 px-4 pb-8">
        <section aria-labelledby="auth-title" className="flex flex-col gap-6 rounded-xl bg-surface p-5 shadow-card sm:p-7">
          <header className="flex flex-col gap-1">
            <h1 id="auth-title" className="text-3xl font-semibold tracking-tight text-ink">
              {copy.title}
            </h1>
            <p className="text-base text-ink-muted">{copy.subtitle}</p>
          </header>
          {mode === "login" ? <LoginForm demoAccounts={mockDemoAccounts} /> : <SignupForm />}
        </section>

        <p className="text-center text-sm text-ink-muted">
          {copy.prompt}{" "}
          <Link
            href={copy.href}
            className="inline-flex min-h-11 items-center rounded-sm font-semibold text-primary underline underline-offset-4"
          >
            {copy.link}
          </Link>
        </p>

        <p className="text-center text-xs text-ink-muted">
          Demo only. No real account or session is created, and nothing is saved.
        </p>
      </div>
    </main>
  );
}
