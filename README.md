# ChargeX

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Next.js 16.4](https://img.shields.io/badge/Next.js-16.4-black?logo=nextdotjs)](frontend/package.json)
[![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](frontend/package.json)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](frontend/tsconfig.json)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)](frontend/app/globals.css)

ChargeX is a battery rental service for light electric vehicles. Riders find a charged battery at a nearby kiosk, rent it by the hour, day or week, and bring it back. Kiosk staff use an admin screen to rent batteries out and see who has which battery and when it is due.

The long-term plan runs the service on the [Internet Computer](https://internetcomputer.org/) (ICP), with battery monitors and kiosks feeding live data to it. It started as a WCHL 2025 hackathon project.

> **Where it stands today:** the rider app and the admin portal are built in `frontend/` and run on **mock data only**. No backend, no real logins, no real payments, and nothing is saved between page loads. The ICP canisters, hardware and marketing site are still plans: their folders hold design notes, not code. See [Feature status](#feature-status).

## Contents

- [Purpose and users](#purpose-and-users)
- [Main use cases](#main-use-cases)
- [Screenshots](#screenshots)
- [Features](#features)
  - [Rider app](#rider-app)
  - [Rental admin portal](#rental-admin-portal)
  - [Energy trading (paused)](#energy-trading-paused)
  - [Shared across both](#shared-across-both)
- [Feature status](#feature-status)
- [User roles and permissions](#user-roles-and-permissions)
- [Technology stack](#technology-stack)
- [External services](#external-services)
- [Repository layout](#repository-layout)
- [Run it locally](#run-it-locally)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)

## Purpose and users

**Problem.** Riders of e-bikes, e-scooters and e-tricycles have no easy way to get a charged battery when theirs runs low, and no easy way to tell how healthy a battery is. Kiosks that lend batteries need to know who has each one and when it is due back.

**What ChargeX does.** It lets a rider rent a charged battery for a set time from a kiosk and lets the kiosk track every battery it has out.

**Objectives**

- A rider can find, rent and return a battery without reading instructions.
- A kiosk always knows which batteries are out, who has them, and which are late.
- Later: battery health and location come from the batteries themselves, and payments and records live on ICP.

**Intended users**

| User | Who they are | What they need |
| --- | --- | --- |
| Rider | Light EV riders, many of them older adults and tricycle drivers using a phone outdoors | Big text, plain words, one task per screen |
| Rental admin | Staff at a ChargeX kiosk or branch | A quick view of late and due rentals, and a fast way to rent a battery out |

The demo uses Philippine pesos (₱) and kiosks around Metro Manila.

## Main use cases

1. **Rent a battery.** The rider finds a ready battery near them, checks its charge and price, picks 1 hour, 1 day or 1 week, and pays.
2. **Keep track of a rental.** The rider sees how long until each battery is due, which ones are late, and what they owe.
3. **Return, extend or report.** From a lease the rider can return the battery, add more time, or report a problem.
4. **Rent out at the counter.** The admin fills in a short form (rider name, mobile number, battery, duration) to hand a battery over.
5. **Chase late returns.** The admin sees late and due-soon rentals first, opens one, and calls the rider or marks it returned.
6. **Check stock by branch.** The admin sees how many batteries are ready at each kiosk, as a list or on a map.

## Screenshots

Taken from the current build at phone width (390 px). All names, phone numbers and accounts are mock data.

### Rider screens

<table>
  <tr>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/login.png" width="220" alt="Login screen with Rider and Rental admin demo login buttons"><br>
      <b>Login.</b> Demo login buttons fill in the form for each role.
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/signup.png" width="220" alt="Sign-up form"><br>
      <b>Sign up.</b> Name, email and password. The account lasts until reload.
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/dashboard.png" width="220" alt="Rider home with Kuri tip, quick actions, energy cards, upcoming returns and battery card"><br>
      <b>Rider home.</b> Kuri's tip, quick actions, energy use, what is due, and the rider's battery.
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/notifications.png" width="220" alt="Notifications sheet listing lease and battery alerts"><br>
      <b>Notifications.</b> Alerts with severity labels, unread dots and Mark all as read.
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/header-menu.png" width="220" alt="Header menu with account, customer service, settings switches and log out"><br>
      <b>Menu.</b> Account, customer service, preview settings and log out.
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/kuri-chat.png" width="220" alt="Customer service chat with Kuri and suggested questions"><br>
      <b>Chat with Kuri.</b> Suggested questions and canned answers.
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/batteries.png" width="220" alt="List of ready batteries by kiosk"><br>
      <b>Find a battery.</b> Ready batteries near the rider, nearest first.
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/battery-map.png" width="220" alt="Map of ready batteries with basemap switcher"><br>
      <b>Battery map.</b> Pins for ready batteries, with Color, Dark and Satellite maps.
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/battery-details.png" width="220" alt="Battery details sheet with charge, range, price and condition"><br>
      <b>Battery details.</b> Charge, range, price and condition before renting.
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/lease-wizard.png" width="220" alt="Lease wizard step one with duration choices"><br>
      <b>Lease step 1.</b> Pick 1 hour, 1 day or 1 week.
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/lease-review.png" width="220" alt="Lease review with total, kiosk, duration, name and mobile"><br>
      <b>Lease step 3.</b> Check the total and details before paying.
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/payment.png" width="220" alt="Payment screen with demo wallet and demo card"><br>
      <b>Payment.</b> Demo wallet or demo card. No money is taken.
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/leases.png" width="220" alt="My leases list with Late, Due soon and Active rows"><br>
      <b>My leases.</b> Current and returned leases, late ones first.
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/lease-detail.png" width="220" alt="Lease detail with Add more time, Return battery and Report a problem"><br>
      <b>Lease detail.</b> Due time and cost, then add time, return, or report a problem.
    </td>
  </tr>
</table>

### Admin screens

<table>
  <tr>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/admin-home.png" width="220" alt="Admin home with out-now and ready counts and a needs-attention list"><br>
      <b>Admin home.</b> Batteries out and ready, the most urgent rental, and what needs attention.
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/admin-rentals.png" width="220" alt="Admin rentals list with late, due soon and out rentals"><br>
      <b>Rentals.</b> Who has a battery, late first, with a Returned tab.
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/admin-rental.png" width="220" alt="Rental sheet with rider details, Mark as returned and Call buttons"><br>
      <b>Rental details.</b> Phone, battery, kiosk, times and cost, with Mark as returned and Call.
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/admin-rent-out.png" width="220" alt="Rent out a battery form"><br>
      <b>Rent out.</b> Rider name, mobile number, a ready battery and a duration.
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/admin-batteries.png" width="220" alt="Available batteries grouped by kiosk with Rent out buttons"><br>
      <b>Available batteries.</b> Ready stock per branch, each with Rent out.
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/screenshots/admin-map.png" width="220" alt="Branch map with ready counts per kiosk"><br>
      <b>Branch map.</b> One pin per branch with its ready count.
    </td>
  </tr>
</table>

The paused trading screens are not shown because `/trading` returns 404 in this build.

## Features

Everything below runs in the browser on mock data. Actions change the screen but are lost on reload.

### Rider app

| Feature | Route | What the rider can do |
| --- | --- | --- |
| Home | `/dashboard` | See a tip from Kuri, quick actions (Map, Return, Pay, Track), energy charged and used (last 7 days, plus Day / Week / Month totals), a "Bring back in" countdown, upcoming returns and payments, and their battery's charge and status. A temporary Start / Stop charging switch stands in for live battery data. |
| Notifications | bell on `/dashboard` | Open a list of alerts with an unread count, mark all as read, and see a new alert arrive while on the page. |
| Find a battery | `/batteries` | Browse ready batteries as a list or a map, switch the map between Color, Dark and Satellite, and use their location or a default area. |
| Battery details | `/batteries?battery=<id>&sheet=details` | Check charge, range ("You can drive about"), price per hour and condition, then start a lease or get directions. Busy batteries cannot be leased. |
| Lease wizard | `/batteries/lease?battery=<id>` | Pick 1 hour, 1 day or 1 week, read the pickup details, review the total. |
| Payment | inside the lease wizard | Choose a demo wallet or demo card and pay. About 1 in 5 payments fails on purpose so the retry path can be seen. No money moves. |
| My leases | `/leases` | See current and returned leases, late first. Open a lease to see when it is due and what it costs, then add more time, return the battery, or report a problem. |

### Rental admin portal

| Feature | Route | What the admin can do |
| --- | --- | --- |
| Home | `/admin` | See a tip from Kuri, batteries out now and ready, the most urgent rental, a "Needs attention" list (late, due soon), and ready stock by branch. |
| Rentals | `/admin?view=rentals` | See who has a battery (Out now / Returned), late first. Open a rental to see phone, battery, kiosk, times and cost, then **Call** the rider or **Mark as returned**. |
| Rent out | raised button in the admin nav | Fill in rider name, mobile number, a ready battery and a duration. The cost is shown before saving. |
| Available batteries | `/admin?view=batteries` | See ready, out and in-repair counts per branch. **Rent out** on a battery opens the form with that battery filled in. |
| Branch map | `/admin?view=map` | One pin per branch showing how many batteries are ready. Branches with none ready stand out. |

### Energy trading (paused)

Built in `frontend/features/trading/` but hidden at the product owner's request: `/trading` returns 404 and the Trade nav item is commented out (search the code for `TRADING PAUSED`). When restored it has three tabs:

| Tab | What the rider can do |
| --- | --- |
| Market | Browse offers of spare battery power, cheapest first, and **Buy** one: pick an amount within the seller's limit, see the total, get a receipt. Purchases succeed or fail at random, with a retry. |
| Tracking | See the rider's battery charge, how far it can go, where it is, its condition, and battery care alerts. |
| Portfolio | See money earned and spent and energy traded, cancel their own offers (with a confirmation), and read past buys and sales. |

**Sell my extra power** opens a sheet to list spare energy (limited by the battery's charge) at a price per kWh, with the possible earnings shown. Offers and trades live in memory only.

### Shared across both

- **Login and sign-up** (`/`, `/signup`): email and password forms with demo login buttons for each role. Sign-up accounts last until reload.
- **Header menu**: account details, customer service (a chat with Kuri), preview settings (notifications, Kuri's tips, sounds), and log out.
- **Kuri**: ChargeX's pixel battery mascot. Kuri's look and tip follow the battery (charging, low, fault) on the rider home and the rental counts on the admin home.
- **Demo states**: add `?demo=loading`, `?demo=empty` or `?demo=error` to a screen to see its loading, empty or error state.

## Feature status

| Status | Meaning |
| --- | --- |
| **Built** | Works in the UI on mock data. The [frontend roadmap](frontend/docs/roadmap.md) still lists most items as in progress until a manual phone-width and keyboard check is done. |
| **Partial** | Built but hidden, preview-only, or limited. |
| **Planned** | Designed in the docs. No code yet. |

| Area | Status | Notes |
| --- | --- | --- |
| Rider app (home, find, details, lease, pay, my leases, notifications) | Built | Mock data, simulated payments |
| Rental admin portal | Built | Not access-controlled |
| Login and sign-up | Built | Demo only: no session, every route opens directly |
| Battery and branch maps | Built | Needs an internet connection for map tiles |
| Kuri support chat | Partial | Canned answers; no real person is reached |
| Settings in the header menu | Partial | Switches are not saved |
| Energy trading and battery tracking (`/trading`) | Partial | Built, but paused by the product owner: the route returns 404 and the nav item is hidden. See [Energy trading (paused)](#energy-trading-paused) |
| ICP canisters (leasing, telemetry, AI inference, user profile, notifications) | Planned | See [`application/README.md`](application/README.md) |
| Internet Identity login | Planned | Will replace the demo login |
| ckBTC / ICRC payments, ICRC-7 battery NFTs | Planned | |
| On-chain battery health predictions | Planned | |
| ESP32 battery monitor, Raspberry Pi kiosk | Planned | Bill of materials and schematic notes only |
| Marketing website (`main-website/`) | Planned | |
| Automated tests, CI, deployment | Planned | Checks today are lint, typecheck and build |

## User roles and permissions

| Role | Lands on | Can see and do |
| --- | --- | --- |
| Rider | `/dashboard` | Their own home, battery finder, lease wizard, payments and leases |
| Rental admin | `/admin` | All rentals, rent-out form, stock and map for every branch |

Roles only decide where a demo login lands. There is no access control yet: any route opens for anyone. Real permissions arrive with Internet Identity and the backend.

## Technology stack

**Frontend** (`frontend/`, the only part with code)

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.4 (App Router, Turbopack, Cache Components) |
| UI | React 19 with the React Compiler |
| Language | TypeScript 5, strict mode |
| Styling | Tailwind CSS 4 with CSS design tokens |
| Maps | MapLibre GL through a vendored mapcn component |
| Icons | `lucide-react` and inline SVG |
| Lint | ESLint 9 with `eslint-config-next` |

The frontend uses a feature-folder layout (`features/<feature>/`), with thin route files in `app/` and shared primitives in `components/ui/`. Data comes from typed mock files inside each feature, so real adapters can replace them later without changing components. Details: [`frontend/docs/architecture.md`](frontend/docs/architecture.md).

**Backend:** none yet. The plan is several ICP canisters written in Rust. See [`application/README.md`](application/README.md) and [`docs/diagrams/architecture/system-architecture.md`](docs/diagrams/architecture/system-architecture.md).

**Database:** none yet. Mock data lives in memory. Planned storage is canister state on ICP.

**Hardware:** none built yet. Planned ESP32 battery monitors and a Raspberry Pi kiosk. See [`hardware/`](hardware/README.md).

## External services

| Service | Used for | Status |
| --- | --- | --- |
| CARTO basemaps | Color and Dark map tiles | In use, no API key |
| Esri World Imagery | Satellite map tiles | In use, no API key |
| unpkg | Loads the MapLibre worker script | In use |
| Google Fonts (via `next/font`) | Geist font, downloaded at build time | In use |
| Browser geolocation | "Use my location" on the battery finder | In use, optional |
| Internet Computer, Internet Identity, ckBTC | Backend, login, payments | Planned |

## Repository layout

```
ICP-ChargeX/
├── frontend/       Rider app and admin portal (Next.js). The working code.
├── application/    Planned ICP canisters (README only)
├── hardware/       Planned ESP32 monitor and Pi kiosk (BOM and schematic notes)
├── main-website/   Planned marketing site (README only)
├── shared/         Planned shared libraries (README only)
├── deployment/     Planned deployment setup (README only)
├── scripts/        Planned build scripts (README only)
└── docs/           Architecture and user-flow diagrams, README screenshots
```

## Run it locally

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/AgamaOrg/ICP-ChargeX.git
cd ICP-ChargeX/frontend
npm install
npm run dev
```

Open http://localhost:3000 and tap **Rider** or **Rental admin** under "Or try a demo login", then **Log in**.

Checks, run from `frontend/`:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Documentation

| Doc | What it covers |
| --- | --- |
| [`frontend/README.md`](frontend/README.md) | Frontend setup and structure |
| [`frontend/docs/`](frontend/docs/README.md) | Rules, architecture, design, roadmap and glossary for the frontend |
| [`frontend/docs/roadmap.md`](frontend/docs/roadmap.md) | Item-by-item frontend status |
| [`docs/diagrams/architecture/system-architecture.md`](docs/diagrams/architecture/system-architecture.md) | Planned system architecture |
| [`docs/diagrams/user-flows/user-journey.md`](docs/diagrams/user-flows/user-journey.md) | Planned user journeys |
| [`ChargeX_Decentralized_BaaS_Platform_on_ICP_Technical_Documentation.md`](ChargeX_Decentralized_BaaS_Platform_on_ICP_Technical_Documentation.md) | Original technical concept |
| [`ChargeX_Easy_Guide_to_Decentralized_BaaS_on_ICP.md`](ChargeX_Easy_Guide_to_Decentralized_BaaS_on_ICP.md) | Plain-language concept guide |
| [`hardware/BOM.md`](hardware/BOM.md), [`hardware/ESP32-Schematic.md`](hardware/ESP32-Schematic.md) | Planned hardware parts and wiring |

The concept docs and the folder READMEs outside `frontend/` describe the original hackathon plan, not the current build.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Frontend work follows [`frontend/docs/rules.md`](frontend/docs/rules.md).

## License

MIT. See [`LICENSE`](LICENSE).
