import { Bike, Store } from "lucide-react";
import type { AccountRole, DemoAccount } from "../types";

type DemoCredentialsProps = {
  accounts: DemoAccount[];
  onUse: (account: DemoAccount) => void;
};

const ROLE: Record<AccountRole, { label: string; Icon: typeof Bike }> = {
  rider: { label: "Rider", Icon: Bike },
  admin: { label: "Rental admin", Icon: Store },
};

// Demo accounts are shown on purpose: there is no real login yet, and no
// session is created (glossary: Internet Identity).
export function DemoCredentials({ accounts, onUse }: DemoCredentialsProps) {
  return (
    <section aria-labelledby="demo-logins-title" className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
        <h2 id="demo-logins-title" className="text-sm font-medium text-ink-muted">
          Or try a demo login
        </h2>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {accounts.map((account) => {
          const { label, Icon } = ROLE[account.role];
          return (
            <li key={account.email}>
              <button
                type="button"
                onClick={() => onUse(account)}
                aria-label={`Fill in the ${label.toLowerCase()} demo login, ${account.email}`}
                className="flex min-h-14 w-full items-center gap-3 rounded-lg border border-line bg-surface p-3 text-left transition-colors duration-150 hover:bg-primary-soft"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-base font-semibold text-ink">{label}</span>
                  <span className="truncate text-sm text-ink-muted">{account.email}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="text-center text-xs text-ink-muted">Tap one to fill in the email and password.</p>
    </section>
  );
}
