# Design Direction

**Status:** direction approved. Green palette and logo from the ChargeX logo sheet (2026-11-30) applied in `app/globals.css` and `components/common/logo.tsx`.
**Read first:** [`rules.md`](./rules.md) · [`architecture.md`](./architecture.md).
**Last updated:** 2026-11-30 (shortcuts under Kuri, wave on every visit, §8.1, §8.8; sheet open/close motion, §10; menu help + settings, Kuri chat, talk move, §3, §8.1; header menu, §3; charge switch, §8.1; Kuri mint card and random tips, §4.3, §8.1; brighter brand-green for Kuri band, centre nav button and auth band; login redesign, §8.9; green palette and new logo, §2, §4.3 to §4.5; Kuri speech bubble, §8.1; Kuri banner shared with admin and temporary Charge button, §8.1, §8.8; home layout pass, §6, §8.1, §8.8; soft-surface restyle, §1 and §3; shared focus ring, §11)

---

## 1. The intent

ChargeX should feel like a wallet app: **plain, calm, and obvious**. The reference point is GCash's simplicity — one clear task per screen, big rounded cards, a short bottom nav, large readable amounts, minimal chrome.

We are borrowing the *approach*, not the brand:

- ✅ Card-based home, quick-action grid, bottom navigation, one primary action per screen.
- ❌ GCash's blue palette, logo, icon set, copy, or exact layouts.

Surface style (2026-11-29) follows the feel of the Tarsi budgeting app: white cards with big radii on the soft canvas, small uppercase card labels, bold numbers, pill controls, a floating pill nav, icons in soft rounded chips, and light status tints. Feel only: no Tarsi assets, colours, copy, or mascot. ChargeX's own mascot is **Kuri**, a pixel battery (§8.1); it appears in the banner on the rider home and the admin home, nowhere else.

A first-time user should be able to lease a battery without reading instructions. If a screen needs a paragraph to explain itself, the screen is wrong.

**Who we design for:** many riders are older adults and tricycle drivers. They use the app outdoors, often one-handed, sometimes with weaker eyesight and little patience for technical words. So:

- Text is 16px or larger for anything a rider must read; 14px only for small print. Never 12px for content.
- Primary buttons are 56px tall, secondary 48px, with 16px semibold labels.
- Show the place (kiosk) and the number that matters (charge, price, due time) first. Battery codes, coordinates, and percentages of health come second or not at all.
- Use everyday words: "Bring back in 2 days", "Late", "You can drive about 42 km", "Battery condition: Good". Avoid "lease lifecycle", "telemetry", "portfolio", "offer", "SoH".
- One question per step, two tabs rather than three, and no sort or filter controls unless riders ask for them.
- Hide what a rider cannot act on (for example, batteries that are already leased).

---

## 2. Principles

1. **One primary action per screen.** Everything else is secondary or tertiary.
2. **Show the number that matters.** Charge, price, time remaining — large and unambiguous.
3. **Calm surfaces.** Off-white canvas, white cards, one accent (deep green). The brand gradient appears only where §4.4 allows it; no other decorative gradients or illustrations.
4. **Progressive disclosure.** Summary first; details in a sheet or a dedicated screen.
5. **Touch first.** 44px minimum targets, thumb-reachable primary actions, bottom navigation.
6. **States are designed.** Loading, empty, error, and success are part of the screen, not an afterthought.
7. **Words beat icons.** Icon + label in navigation and actions. No mystery meat.
8. **Motion is feedback, not decoration.** 150–200ms, and disabled under `prefers-reduced-motion`.

---

## 3. App shell

Mobile-first, single column. The desktop layout is the same column, centered — not a stretched dashboard.

```
┌─────────────────────────────┐
│ (▣)            (🔔) (Log out)│  on the canvas, round chips
│ WEDNESDAY, OCTOBER 28       │  date: small caps label
│ Good morning, Alex          │  greeting 30px, name bold
├─────────────────────────────┤
│                             │
│   ┌─────────────────────┐   │
│   │  summary card       │   │  first card carries the
│   │  charge / spend     │   │  screen's main number
│   └─────────────────────┘   │
│                             │
│   Quick actions             │  4-up icon grid
│   ┌────┐ ┌────┐ ┌────┐ ┌──┐ │
│   │    │ │    │ │    │ │  │ │
│   └────┘ └────┘ └────┘ └──┘ │
│                             │
│   Active leases        See  │
│   ┌─────────────────────┐   │
│   │ row                 │   │
│   └─────────────────────┘   │
│                             │
├─────────────────────────────┤
│ ((Home)) ( ⚡ )  My leases    │  floating pill nav, active = filled pill
└─────────────────────────────┘
```

Rules:

- Content width `max-w-md` (~448px) centered on larger screens; page background stays visible outside it.
- Headers sit on the canvas, not on a coloured band. Home (`components/common/brand-header.tsx`): the app icon on the left and round chips on the right: the bell (rider only) and a menu button. The menu (`components/common/header-menu.tsx`, owner request 2026-11-30: the header felt crowded) slides in from the right (`<Sheet side="right">`) with the name and role, **Help → Customer service** (opens the Kuri chat), **Settings** (Notifications, Kuri's tips, Sounds: preview switches held in memory, labelled "Preview only", marked `shortcut:`), **Log out**, and the demo note. It holds account actions only; navigation stays in the bottom nav.
- **Customer service chat** (`components/common/kuri-chat.tsx`, owner request 2026-11-30): a bottom sheet. No on-screen demo note (owner, 2026-11-30); the simulation is labelled in code comments instead (`rules.md` §4). Kuri greets the user, suggested questions show as chips until the first message, and replies come after a short "Kuri is typing…" pause. Answers are keyword matches over a fixed list (`lib/mock/kuri-support.ts`, `shortcut:`); anything else gets the hand-off line "Please wait, someone from the ChargeX team will get back to you shortly." Kuri (56px) sits next to the message box and plays his talk move while a reply is new. Closing the chat returns focus to the menu chip. No charge pill in the header: charge shows in Kuri and **My battery**. Below the chips: the date as a small uppercase label and a 30px greeting with the name in bold. The date follows the demo clock (`MOCK_NOW_ISO`), not the device clock. Inner rider screens (`components/common/page-header.tsx`): optional round back chip and a 24px bold title, sticky on the canvas. Admin inner tabs reuse the home header without the date.
- Bottom nav: 3–5 items, icon + label, floating as a white pill 12px above the screen edge. The active item is a filled `primary-soft` pill with `primary` text. Never hide primary navigation behind a hamburger on mobile. The main action is a raised round `brand-green` button in the centre with a white icon (rider: **Find battery**; admin: **Rent out**); its label sits below on white in `primary`. The rider nav has three items on purpose.
- Page bottom padding clears the floating nav (`pb-[calc(6.5rem+env(safe-area-inset-bottom))]`; admin 7rem).
- Safe-area padding at the bottom (`pb-[env(safe-area-inset-bottom)]`).
- No nested scroll containers. The page scrolls; sheets scroll internally.
- Sheets/modals: slide up from the bottom on mobile, centered dialog on desktop.

---

## 4. Design tokens

Components use the token names below, never raw values. Values live in `:root` in `app/globals.css` and are exposed to Tailwind through `@theme inline`. Change a value there and the whole app follows.

### 4.1 Color roles

| Token | Tailwind usage | Role |
| --- | --- | --- |
| `--color-canvas` | `bg-canvas` | Page background |
| `--color-surface` | `bg-surface` | Cards, sheets, nav |
| `--color-surface-muted` | `bg-surface-muted` | Insets, disabled fields, skeletons |
| `--color-line` | `border-line` | Dividers, card borders, input borders |
| `--color-ink` | `text-ink` | Primary text |
| `--color-ink-muted` | `text-ink-muted` | Secondary text, captions, placeholders |
| `--color-primary` | `bg-primary` / `text-primary` | The one accent: primary action, active nav |
| `--color-primary-foreground` | `text-primary-foreground` | Text/icons on primary |
| `--color-primary-soft` | `bg-primary-soft` | Selected states, subtle accent fills |
| `--color-brand-green` | `to-brand-green`, `fill-brand-green`, `text-brand-green` | Brand accent: app icon, wordmark "x", gradients, chart fills. Never body text |
| `--color-brand-lime` | `fill-brand-lime` | Kuri lime: small accents inside Kuri, and the "x" of the reversed wordmark. Never on light surfaces |
| `--color-success` / `-soft` | `text-success` / `bg-success-soft` | Charged, active, paid |
| `--color-warning` / `-soft` | `text-warning` / `bg-warning-soft` | Low charge, ending soon |
| `--color-danger` / `-soft` | `text-danger` / `bg-danger-soft` | Fault, overdue, destructive |
| `--color-info` / `-soft` | `text-info` / `bg-info-soft` | Neutral system messages |
| `--color-focus` | `ring-focus` | Focus ring, always visible |
| `--color-overlay` | `bg-overlay` | Modal scrim |

### 4.2 Shape, depth, type

| Token | Usage |
| --- | --- |
| `--radius-sm` | Inputs, small chips |
| `--radius-md` | Buttons, list rows |
| `--radius-lg` | Inner panels, list-row tints, icon chips, branch tiles |
| `--radius-xl` | Cards, sheets |
| `--radius-full` | Pills, avatars |
| `--shadow-card` | Resting card elevation (subtle) |
| `--shadow-sheet` | Sheets, sticky bars |
| `--font-sans` | Geist Sans (already loaded) |

Rules:

- **No raw hex in components.** No `bg-[#...]`.
- Status colors are only for status. Never decorate with `success`/`danger`.
- Primary is for the single main action and the active nav item. Two primary buttons on one screen is a bug.
- Dark mode is deferred. Tokens make it possible later; do not add `dark:` variants now.

### 4.3 Brand palette

Five colours plus white from the logo sheet (owner, 2026-11-30; replaces the 2026-10-29 teal palette). Everything else is derived from them.

| Swatch | Hex | Token(s) |
| --- | --- | --- |
| ChargeX green | `#16A34A` | `brand-green`: app icon tile, wordmark "x", gradient end, centre nav button, auth top band |
| Deep green | `#0F7A3C` | `primary`, wordmark "charge" |
| Kuri lime | `#72DC7C` | `brand-lime`: Kuri's bolt and sweat drop, reversed wordmark "x" |
| Mint | `#EAF8EE` | `primary-soft`: selected states, soft fills, Kuri card |
| Text green | `#0B3D22` | `ink` |
| White | `#FFFFFF` | `surface`, `primary-foreground` |

Derived values (all in `app/globals.css`):

| Token | Value | Why |
| --- | --- | --- |
| `canvas` | `#F6FBF7` | Off-white with a green tint; cards sit one step above it |
| `surface-muted` | `#EEF5F0` | Mint-tinted inset: skeletons, meter tracks, hovers |
| `line` | `#D3E6D9` | Mint-tinted divider |
| `ink-muted` | `#4B6355` | The logo sheet's caption grey-green; 6.2:1 on canvas |
| `success` / `-soft` | `#13703A` / `#DCF5E3` | Darker than the brand green so status text passes AA |
| `warning` / `-soft` | `#9A5B0B` / `#FDF1DC` | Amber, unchanged |
| `danger` / `-soft` | `#B42318` / `#FDE7E4` | Red, unchanged |
| `info` / `-soft` | `#1E6A8A` / `#E2F0F6` | Neutral blue, unchanged; not a brand colour |
| `focus` | `#2B7FA3` | Blue, unchanged, so the ring stands apart from green buttons; 4.3:1 on canvas (3:1 needed) |
| `overlay` | `rgb(11 61 34 / 0.55)` | Text-green scrim |
| `shadow-card`, `shadow-sheet` | Text-green tint, low opacity | Shadows pick up the brand instead of grey |

Contrast checks (WCAG 2.2):

| Pair | Ratio | Needed |
| --- | --- | --- |
| `ink` on `canvas` | 11.8:1 | 4.5:1 |
| `ink-muted` on `surface` | 6.5:1 | 4.5:1 |
| `primary-foreground` on `primary` | 5.4:1 | 4.5:1 |
| `primary` on `surface` | 5.4:1 | 4.5:1 |
| `primary` on `primary-soft` | 4.95:1 | 4.5:1 |
| `success` on `success-soft` | 5.35:1 | 4.5:1 |
| `info` on `info-soft` | 5.2:1 | 4.5:1 |
| `warning` on `warning-soft` | 4.85:1 | 4.5:1 |
| `danger` on `danger-soft` | 5.55:1 | 4.5:1 |
| `brand-green` on white | 3.3:1 | Large bold text (wordmark) and graphics only |
| `brand-lime` on white | 1.7:1 | Never on light surfaces |

Rules:

- **Brand green is never body text.** It is for the app icon, the wordmark "x" (large bold, 3:1 is enough), fills, and gradients. Lime is only for small accents inside Kuri and the reversed wordmark "x".
- White text goes on `primary` (deep green), never on `brand-green` (3.3:1). White icons and the logo on `brand-green` are fine (graphics need 3:1).
- The centre nav button and the auth top band use `brand-green`, not deep green (owner, 2026-11-30: deep green read as dull). The Kuri banner is a mint card, not a full-bleed green band: the band felt overwhelming and Kuri's green body blended into it.
- Success is darker than the brand green and always comes with a pill label and glyph. Never use `success` as decoration.
- Deep green (`primary`) stays the single main action and the active nav item.

### 4.4 Brand gradient

Deep green to ChargeX green. Use it only in these places:

| Where | Classes |
| --- | --- |
| Charge meter fill above 20% (`components/ui/battery-meter.tsx`) | `bg-linear-to-r from-primary to-brand-green` |
| Today's bar in the rider "Last 7 days" card (`energy-cards.tsx`); other days `primary-soft` | `bg-linear-to-t from-primary to-brand-green` |
| Chart bars (`trading-summary.tsx`, `usage-chart.tsx`) | `bg-linear-to-t from-primary to-brand-green` |

At 20% charge or less the meter switches to solid `warning`. Do not put the gradient on buttons, cards, or headers.

### 4.5 Logo

Source: the ChargeX logo sheet (2026-11-30): a C drawn as a return arrow around a bolt (charge, swap, return), on a green rounded tile. One component, `components/common/logo.tsx`, draws it as inline SVG with token classes. `app/icon.svg` and `app/apple-icon.png` carry the same drawing for the browser.

| Variation | Component / file | Use it for |
| --- | --- | --- |
| App icon: white symbol on the `brand-green` tile | `<Logo variant="icon" />` (`sm` 44px, `md` 48px, `lg` 64px) | Top-left of the rider and admin home headers (`brand-header.tsx`) |
| Lockup: app icon + "chargex" wordmark | `<Logo />` | Login and sign-up |
| Lockup with tagline | `<Logo tagline />` | Auth screens. Tagline: "Battery rental for e-trikes" |
| Favicon | `app/icon.svg` (Next.js file convention) | Browser tab |
| Home-screen icon | `app/apple-icon.png` (180px, full-bleed; iOS rounds it) | iOS "Add to Home Screen" |
| Reversed lockup: white symbol (no tile) + white "charge", lime "x" | `<Logo reversed />` | Auth top band on `brand-green` |
| Stacked lockup, symbol alone | Not built | Add when a splash screen or print needs them |

Wordmark: lowercase "chargex", Geist Sans extra-bold, tight tracking. "charge" in `primary`, the "x" in `brand-green`. The logo sheet sets it in Plus Jakarta Sans; we keep Geist so no new font loads.

Rules:

- Do not recolour, stretch, rotate, or redraw the symbol. The SVG paths in `logo.tsx` and `app/icon.svg` must match the logo sheet.
- Keep clear space of at least half the icon's height around the lockup.
- Minimum sizes: icon 16px (favicon), lockup 120px wide.
- Next to the visible wordmark the icon is decorative (`aria-hidden`). On its own it is `role="img"` with `aria-label="ChargeX"`.
- `app/icon.svg` and the PNG hold hex values because they are standalone files; components never do.

---

## 5. Typography

Geist Sans only. No display font, no serif.

| Role | Size / line | Weight | Usage |
| --- | --- | --- | --- |
| Amount | 30 / 36 | 600 | Hero numbers (charge %, price) |
| Title | 22 / 28 | 600 | Screen titles |
| Section | 17 / 24 | 600 | Card and list section headers |
| Body | 15 / 22 | 400 | Default text |
| Label | 13 / 18 | 500 | Buttons, field labels, nav |
| Caption | 12 / 16 | 400 | Timestamps, helper text |

Rules:

- Sentence case everywhere, with one exception: **card labels** (the name of a card's main number, e.g. "My battery", "Batteries out now", stat captions, kiosk names in tiles, the date in the home header) are 14px semibold uppercase, `tracking-wider`, `text-ink-muted`. They label a number; they are not kickers above a heading. Section headings ("Active leases", "Needs attention") stay sentence case, bold.
- Big numbers (charge, counts, totals in rows) are bold (700).
- Body text never below 13px; primary content 15–16px.
- Numbers use tabular figures where alignment matters (lists, totals).
- Maximum line length ~65 characters; no justified text.
- Truncate with care: one line for list titles, two for descriptions.

---

## 6. Spacing, radius, and density

- Base unit: **4px**. Prefer even Tailwind steps: `2` (8px), `3` (12px), `4` (16px), `6` (24px), `8` (32px).
- Screen padding: 16px. Card padding: 16px. Gap between cards: 12–16px.
- List row height: 56–64px. Button height: 48px (primary), 40px (secondary), 36px (tertiary/chip).
- Card radius: `--radius-xl`, card padding 20px; sheet top corners: `--radius-xl`.
- Buttons, segmented controls, header chips, and "See all" links are pills (`rounded-full`). Segmented controls: `surface-muted` track, white selected thumb.
- Icon chips (quick actions, admin shortcuts) are 48px soft rounded squares (`rounded-lg bg-primary-soft text-primary`).
- Status tints: rows that need action get a light tint of their status (`STATUS_TINT` in `components/ui/status-pill.tsx`: late `danger-soft/60`, due soon `warning-soft/60`); calm rows stay white. The admin summary tints its Late / Due soon cells only when the count is above zero. The pill and text still carry the status.
- **Stat pair row:** two white cards side by side, label + big number (admin: Out now | Ready; rider: Last 7 days bars | period totals, 2:3 split so the Day / Week / Month toggle fits at 360px).
- **Tinted highlight card:** one full-width `rounded-xl` card in a soft tint with a white icon chip, a card label, a big duration, and the amount on the right. Rider: `primary-soft` "Bring back in" for the next lease that is not late. Admin: the most urgent rental, `danger-soft` "Late by" or `warning-soft` "Due back in". The whole card is the link/button.
- **Grouped list card:** one card, section title + See all, then small bold uppercase group labels in a colour, rows with a 40px icon chip, amount or pill on the right, urgent rows tinted (`STATUS_TINT`). Group label colours: rider "Bring back" `primary`, "To pay" `info`; admin "Late (n)" `danger`, "Due soon (n)" `warning`. The label text always says what the group is.
- One idea per card. Avoid cards inside cards.
- Whitespace is the main design element — when in doubt, remove something.

---

## 7. Components to standardize

Build these in `components/ui/` as they are needed, not all upfront.

| Component | Variants / states |
| --- | --- |
| `Button` | pill; primary, secondary (soft `surface-muted` fill), ghost, danger; loading, disabled; pressed scale 0.98. A `<Link>` that acts as a button uses `buttonClass(variant)` so it looks the same |
| `IconButton` | with required `aria-label`; 44px hit area |
| `Card` | default, interactive (whole-card link), muted |
| `StatTile` | label, value, unit, trend, optional icon |
| `ListRow` | leading icon/avatar, title, subtitle, trailing value/chevron |
| `StatusPill` | success, warning, danger, info, neutral; always includes text |
| `BatteryMeter` | horizontal bar with charge %; accessible `role="meter"` |
| `BottomNav` | 3–5 items, active state, safe-area padding |
| `Sheet` | bottom sheet on mobile, dialog on desktop; focus trap; `Escape` |
| `Stepper` | step count, current step, back navigation |
| `TextField` | label, hint, error, prefix/suffix |
| `Skeleton` | text, card, row shapes |
| `EmptyState` | icon, title, one sentence, one action |
| `ErrorState` | plain message, retry |
| `Toast` | success/error, `aria-live="polite"`, auto-dismiss |

Component rules:

- Props describe meaning, not appearance: `variant="danger"` not `color="red"`.
- Every component works at 360px.
- Every interactive component has focus-visible styling from `--color-focus`.
- No component ships without its loading/disabled/error behavior where relevant.

---

## 8. Screen blueprints

### 8.1 Main dashboard

Current build (2026-11-29, layout pass): canvas header with the app icon top-left, bell and menu chips top-right, the date and "Good morning, **Alex**"; the **Kuri banner** (below); round-icon shortcuts Map · Return · Pay · Track, right under Kuri (owner, 2026-11-30); a two-card row: **Last 7 days** energy bars (today in the brand gradient) | **Today** charged / used kWh with a Day · Week · Month segmented toggle; a tinted **Bring back in** countdown card (next lease that is not late, cost on the right); the **Upcoming** grouped card ("Bring back": every open lease with its pill, late and due-soon tinted; "To pay": extra time on late leases, owed at the hourly price per started hour, paid on return); **My battery**. Energy is shown in kWh, not money: the dashboard never shows a payment as completed (§9) and trading earnings are paused. The sketch below is the original plan.

```
Header: greeting + notification bell (unread count)
┌───────────────────────────────┐
│ Battery status                │
│  78%  Charging                │  big number + status pill
│  ▓▓▓▓▓▓▓▓░░  Est. full 12:40  │
└───────────────────────────────┘
Quick actions
[Lease] [Return] [Pay] [Track]
Active leases             See all
┌───────────────────────────────┐
│ CX-BAT-014 · ends in 2 days   │
│ ₱120.00 · Active        →     │
└───────────────────────────────┘
Energy trading
┌───────────────────────────────┐
│ Earned this month   ₱1,240.00 │
│ 12 kWh sold · 3 open offers   │
└───────────────────────────────┘
```

**Kuri banner** (`components/ui/kuri-banner.tsx`, drawing in `components/ui/kuri-sprite.ts`; the rider's move and tip are picked in `features/dashboard/components/live-battery.tsx`): a `primary-soft` (mint) card with the usual 16px side margins and `rounded-xl`, right under the greeting. Kuri sits at 96px on the left, inside the card and centred with the speech bubble. On the right, a white speech bubble (`shadow-card`, a tail on its left edge pointing at Kuri) holds "Kuri" in bold `primary`, a lightbulb button ("Another tip from Kuri"), and one short line.

**Kuri's tips** (owner request, 2026-11-30): the status line below always shows first. When nothing is urgent (rider: battery not low or faulty; admin: nobody late or due soon), Kuri swaps it once, after 5 seconds, for a random canned tip. The lightbulb shows another random tip any time, and Kuri plays his talk move as he says it. Lists: `mockKuriTips` (`features/dashboard/data/mock.ts`) and `mockAdminKuriTips` (`features/admin/data/mock.ts`), marked `shortcut:` until Kuri's AI exists. Tips are practical riding or kiosk advice in Kuri's first-person voice, one or two short sentences, with the odd joke; never invented numbers about the user's own data. Kuri is a 48×48 pixel sprite drawn as SVG with stepped frames, not smooth tweens.

| Battery | Move | Body | Tip |
| --- | --- | --- | --- |
| Charging | Charging (bolt, fills up, sparkles) | Amber → green as it fills | "Charging now. A full battery takes you farther." |
| 20% or less, or fault | Low battery (tired, sweat drop) | Amber | "Your battery is low. Swap it at a kiosk soon." / fault line |
| Otherwise | Wave once, then idle | Green | "Hi Alex, your battery is ready to go." |
| No battery | Wave once, then idle | Green | "Hi Alex, I'm Kuri. Lease a battery and I'll keep an eye on it." |

Rules:

- Colours are token classes only: outline `ink`, body `brand-green` / `success` / `success-soft` (amber: `warning` tints at 20% or less, the same cut-off as the meter), metal `surface-muted` / `line` / `ink-muted`, bolt and sweat `brand-lime`. No hex in the sprite.
- The sprite is decorative (`aria-hidden`); the tip text carries the status, so colour is never the only signal.
- Under `prefers-reduced-motion` Kuri holds a single frame. Kuri waves hello every time the home screen shows, including after each login (owner, 2026-11-30; it resets when `cacheComponents` hides the page), whatever his status move; a talk that ends mid-wave lets the wave finish; idle loops are slow (6 fps with long holds) and never move the layout.
- Kuri appears only in the banner on the rider home and the admin home (§8.8), and in the customer service chat (§3, owner request 2026-11-30). Do not add it to forms, money flows, inner tabs, or other sheets.
- **Talk move** (`talk` in `kuri-sprite.ts`: open / smile / "o" / flat mouth with a small hand gesture, 8 fps). Kuri plays it whenever his line changes, for about as long as the line takes to read (45 ms a character, 1.2 to 4 s; `useKuriTalk` in `kuri-banner.tsx`), then returns to his status move. This covers the first tip, random tips, the lightbulb, and chat replies.
- Kuri and **My battery** read one shared battery state (`features/dashboard/context/battery-context.tsx`).

**Temporary charge switch** (owner request, 2026-11-30): the rider's battery starts **Idle** and never charges on its own. **Start charging** (secondary, full width, at the bottom of **My battery**) switches it to Charging; it then gains 1% a second (demo speed) until 100%, where it turns Idle and the button reads **Fully charged** (disabled). While charging the button reads **Stop charging**. It is disabled on a fault. The meter, the estimate line, and Kuri follow it together. It is mock only and marked `shortcut:` in `battery-status-card.tsx`; remove it when kiosk charging telemetry lands.

### 8.2 Available batteries (map + list)

```
Header: "Find a battery"  [List|Map]
┌───────────────────────────────┐
│                               │
│          map / list           │
│      (pins + selected card)   │
│                               │
└───────────────────────────────┘
Bottom card (selected battery)
┌───────────────────────────────┐
│ CX-BAT-014        ● Available │
│ 1.2 km · Kiosk A · 92%        │
│ [ View details ]              │
└───────────────────────────────┘
```

Map rules: never the only way to find a battery. A list view must always exist. Permission denied or map failure = list view, no dead end.

Map styles (`features/battery-leasing/data/map-styles.ts`): **Color** (default, CARTO Voyager), **Dark** (CARTO Dark Matter), **Satellite** (Esri imagery with place labels). The picker sits top-left on the map, zoom buttons top-right (44px), attribution bottom-right. Pins are white discs with a status-coloured pin icon so they read on all three; the selected pin gets a deep green ring and a text label. Panning needs two fingers or Ctrl so the page still scrolls.

### 8.3 Battery details

Bottom sheet: label, status pill, charge meter, health meter, distance, kiosk, estimated range, price per hour. Primary action: **Lease this battery**. Secondary: **Directions**.

### 8.4 Lease creation wizard

```
[ 1 Details ] — 2 Payment — 3 Review
Choose duration
( ) 1 hour    ( ) 1 day    (•) 1 week
Start time
[ Now ▾ ]
[ Continue ]
```

Three steps max. Progress visible. Back never loses input. Review step repeats the total in large type. Simulated behavior is labeled.

### 8.5 Payment

```
Total due
₱1,250.00
Duration 1 week · CX-BAT-014

[ Pay ₱1,250.00 ]

Demo only — no real payment is processed.
```

States: idle → processing → success → failure (retry, change method). Never a spinner with no escape.

### 8.6 Lease management

Tabs: **Now** (active, due soon, and late, with late first) · **Returned**. Each row: battery, "Bring back in …" or "Was due …", one status pill (Active / Due soon / Late / Returned). Detail view: the due time as the big line, the date under it, cost, then **Add more time**, **Return battery**, **Report a problem**. Destructive actions use a confirmation sheet with the consequence spelled out.

### 8.7 Energy trading + tracking

```
Header: "Buy and sell power"
[ Buy ] [ My battery ] [ Earnings ]   view tabs, URL-held

Buy  (cheapest first, no sort control)
┌───────────────────────────────┐
│ 3.5 kWh        ₱18.50 per kWh │
│ Maria S. · Kiosk B · 2.4 km   │
│ [ Buy ]                       │  outlined
└───────────────────────────────┘
[ Sell my extra power ]

My battery: big charge, "You can drive about", where it is,
battery condition (Good / Fair / Worn), battery care alerts.
No GPS preview, coordinates, or usage chart.
Earnings: "You earned" this month (big), "You spent", what you
are selling now (Stop, with confirmation), past buys and sales.

Buy and sell actions open sheets. Money actions keep the
line "This is a demo. No money will be taken."

---

### 8.8 Rental admin (wallet-style)

```
┌───────────────────────────────┐
│ (■)                 (Log out) │  canvas header, round chips
│ WEDNESDAY, OCTOBER 28         │
│ Good morning, Rental admin    │
├───────────────────────────────┤
│ ┌──────────┐ ┌──────────┐     │  stat pair row
│ │ 6        │ │ 5        │     │
│ │ OUT NOW  │ │ READY    │     │
│ └──────────┘ └──────────┘     │
│ [↩ LATE BY 12 hours  ₱300.00] │  tinted highlight: most urgent
├───────────────────────────────┤
│ [Rentals][Returned][Batteries][Map]  soft square icon chips
│ Needs attention        See all│  grouped: LATE (n) / DUE SOON (n), max 3 rows, cost right
│ Ready by branch        See all│  3-up grid, 0 ready in amber
├───────────────────────────────┤
│ ((Home)) Rentals ( ⚡ ) Batteries Map │  floating pill nav, raised centre: Rent out
└───────────────────────────────┘
```

Same shell as the rider home (§3): canvas header with date and greeting, icon-chip shortcuts right under Kuri (owner, 2026-11-30), stat pair row, tinted highlight card and grouped list (§6), floating pill nav with a raised centre action. Not borrowed: GCash's or Tarsi's colours, logos, icons, or copy. The raised **Rent out** button is the single primary action; success messages show as a dark toast above the nav and hide after 5 seconds. Inner tabs (Rentals, Batteries, Map) use the same header with the tab name as the bold title and no date.

The admin home shows the same **Kuri banner** (§8.1) under the greeting, waving then idle, with one line from the rental data, most pressing first: "2 riders are late. Call them first." → "1 battery is due back soon. Keep a slot free." → "Everyone is on time. 5 batteries are ready to rent." It is hidden while loading and on error.


### 8.9 Login and sign-up

`features/auth/auth.tsx` (2026-11-30): a `brand-green` top band (rounded bottom) holds the reversed lockup and nothing else, since white text on `brand-green` fails AA. A white card overlaps the band's bottom edge and holds the title ("Welcome back" / "Create your account"), a short subtitle, and the form. On login, the demo logins sit under the **Log in** button after an "Or try a demo login" divider: one bordered button per account (icon chip, role, email). Tapping one fills in the email and password; passwords are not shown. The sign-up link and the demo-only note sit below the card.

## 9. Content style

- Sentence case, second person, no exclamation marks.
- Buttons are verbs: "Lease battery", "Continue", "Retry payment".
- Errors say what happened and what to do: "We couldn't load your leases. Check your connection and try again."
- Never blame the user. Never expose stack traces, IDs, or HTTP codes.
- Currency: `Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP" })` → `₱1,250.00`.
- Dates: absolute in details ("Oct 28, 2026, 3:40 PM"), relative in lists ("in 2 days").
- Percent: whole numbers for charge and health (`78%`), one decimal only if precision matters.
- Label mock/simulated data plainly: "Demo data", "No real payment is processed." Exception: the dashboard (`/dashboard`) shows no on-screen demo labels, by the product owner's decision (2026-10-29). Its mock data is labelled in code comments, and it must never show a payment, lease action, or transfer as completed.

---

## 10. Motion

- Duration 150–200ms, `ease-out` for entrances, `ease-in` for exits.
- Sheets slide up + fade scrim; buttons get a pressed state, not a bounce. All of it lives in `components/ui/sheet.tsx` (2026-11-30): 300ms ease-out on open **and** close (CSS `@starting-style` + `transition-behavior: allow-discrete`, no library). Bottom sheets rise from the bottom on phones and fade up 16px into the centre from `sm`; `side="right"` (the header menu) slides in from the right. The scrim fades between transparent and `overlay`. While closing, the sheet keeps showing its last content so it never slides out empty. New chat messages fade up 8px in 200ms.
- Status changes (charge, lease state) cross-fade the value, not the whole card.
- Skeletons may shimmer slowly; disable under `prefers-reduced-motion`.
- No parallax, no auto-playing carousels, no attention-seeking loops.

---

## 11. Accessibility

- Contrast: 4.5:1 for body text, 3:1 for large text and UI boundaries.
- Never encode status in color alone — pill text + icon.
- Focus ring: 2px `--color-focus` with 2px offset, on every focusable element. It is one base rule (`:focus-visible` in `app/globals.css`), so components do not repeat focus classes; radio cards style their label with `has-focus-visible:`.
- Touch targets 44×44px minimum; adjacent targets separated by at least 8px.
- Dialogs: focus trap, `Escape` closes, focus returns to trigger, background inert.
- Live updates (charge, notifications, payment result) announced politely via `aria-live`.
- Forms: visible labels, `aria-describedby` for hints/errors, errors announced on submit.
- Respect `prefers-reduced-motion` and never disable pinch zoom.
- Test with 200% text zoom — no clipped labels, no overlapping controls.

---

## 12. Design acceptance checklist

Before marking a UI item done:

- [ ] One obvious primary action; no competing accents.
- [ ] Works at 360px with no horizontal scroll.
- [ ] All four states implemented and reachable.
- [ ] Long text, missing values, and 99%/0%/100% values look right.
- [ ] Keyboard-only path complete; focus visible.
- [ ] Contrast and status-not-by-color checks pass.
- [ ] No raw hex, no inline styles for static values.
- [ ] Copy follows section 9; simulated data is labeled.

See also: [`roadmap.md`](./roadmap.md) · [`skills.md`](./skills.md) · [`glossary.md`](./glossary.md)
