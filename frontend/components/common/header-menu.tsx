"use client";

import Link from "next/link";
import { ChevronRight, LogOut, Menu, MessageCircle } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { KuriChat } from "./kuri-chat";

type HeaderMenuProps = {
  name: string;
  /** Shown under the name, e.g. "Rider" or "Rental admin". */
  role: string;
};

// shortcut: settings only live in memory, hook them up once real accounts exist.
const SETTINGS = [
  { id: "notifications", label: "Notifications", hint: "Due times and low battery", on: true },
  { id: "kuri-tips", label: "Kuri's tips", hint: "Random tips on the home screen", on: true },
  { id: "sounds", label: "Sounds", hint: "Play a sound for new alerts", on: false },
] as const;

type SettingId = (typeof SETTINGS)[number]["id"];

/** Menu button for the home header: account, help, settings, and log out. */
export function HeaderMenu({ name, role }: HeaderMenuProps) {
  const [open, setOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  // New key each time means a fresh chat. It stays mounted so it can slide out.
  const [chatSession, setChatSession] = useState(0);
  const [settings, setSettings] = useState<Record<SettingId, boolean>>(
    () => Object.fromEntries(SETTINGS.map((s) => [s.id, s.on])) as Record<SettingId, boolean>,
  );
  const menuButton = useRef<HTMLButtonElement>(null);

  // Next keeps this page alive after logout; come back to a closed menu.
  useLayoutEffect(
    () => () => {
      setOpen(false);
      setChatOpen(false);
    },
    [],
  );

  function openChat() {
    setOpen(false);
    setChatSession((n) => n + 1);
    setChatOpen(true);
  }

  function closeChat() {
    setChatOpen(false);
    // The chat button was inside the menu, which is closed now, so focus the menu button.
    setTimeout(() => menuButton.current?.focus());
  }

  return (
    <>
      <button
        ref={menuButton}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        className="inline-flex size-11 items-center justify-center rounded-full bg-surface text-ink shadow-card transition-colors duration-150 hover:bg-surface-muted"
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title="Menu"
        side="right"
        footer={
          <>
            {/* No real session yet, so this just goes back to login. */}
            <Link href="/" onClick={() => setOpen(false)} className={`${buttonClass("secondary")} w-full`}>
              <LogOut aria-hidden="true" className="size-5" />
              Log out
            </Link>
            <p className="text-center text-xs text-ink-muted">Demo account. Nothing is saved.</p>
          </>
        }
      >
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-soft text-lg font-bold text-primary"
            >
              {name.charAt(0)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-base font-semibold text-ink">{name}</p>
              <p className="text-sm text-ink-muted">{role}</p>
            </div>
          </div>

          <section aria-labelledby="menu-help" className="flex flex-col gap-2">
            <h3 id="menu-help" className="text-sm font-semibold tracking-wider text-ink-muted uppercase">
              Help
            </h3>
            <button
              type="button"
              onClick={openChat}
              className="flex min-h-14 w-full items-center gap-3 rounded-lg bg-surface-muted px-3 text-left transition-colors duration-150 hover:bg-primary-soft"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface text-primary">
                <MessageCircle aria-hidden="true" className="size-5" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-base font-semibold text-ink">Customer service</span>
                <span className="text-sm text-ink-muted">Chat with Kuri</span>
              </span>
              <ChevronRight aria-hidden="true" className="size-5 text-ink-muted" />
            </button>
          </section>

          <section aria-labelledby="menu-settings" className="flex flex-col gap-2">
            <h3 id="menu-settings" className="text-sm font-semibold tracking-wider text-ink-muted uppercase">
              Settings
            </h3>
            <ul className="flex flex-col divide-y divide-line rounded-lg bg-surface-muted">
              {SETTINGS.map((setting) => (
                <li key={setting.id}>
                  <label className="flex min-h-14 cursor-pointer items-center gap-3 px-3 py-2">
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-base font-medium text-ink">{setting.label}</span>
                      <span className="text-sm text-ink-muted">{setting.hint}</span>
                    </span>
                    <input
                      type="checkbox"
                      role="switch"
                      checked={settings[setting.id]}
                      onChange={(event) => setSettings({ ...settings, [setting.id]: event.target.checked })}
                      className="peer sr-only"
                    />
                    {/* Just the look. The checkbox above does the work. */}
                    <span
                      aria-hidden="true"
                      className="relative h-7 w-12 shrink-0 rounded-full bg-line transition-colors duration-150 peer-checked:bg-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-surface after:shadow-card after:transition-transform after:duration-150 peer-checked:after:translate-x-5"
                    />
                  </label>
                </li>
              ))}
            </ul>
            <p className="text-xs text-ink-muted">Preview only. Settings aren&apos;t saved yet.</p>
          </section>
        </div>
      </Sheet>
      <KuriChat key={chatSession} open={chatOpen} onClose={closeChat} name={name} />
    </>
  );
}
