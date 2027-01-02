---

version: alpha
name: easyrender.ai
description: >
Design system for easyrender.ai: photos of products turned into 3D models and AR, sold to
e-commerce and real estate teams. Two surfaces share one shadcn token layer. The product
(dashboard, auth, render pages) and marketing studio (landing, hub) are always dark, regardless
of the system colour scheme. Both use the studio carbon palette; colour belongs to the 3D
object and the XYZ axes inside the viewports.

colors:
# ── Shared web surface (apps/web/app/globals.css, always dark) ─────────────

# Components use the semantic names, never the values. Document color-scheme is dark.

background: "#0A0A0B"
foreground: "#ECEBE7"
card: "#131315"
popover: "#1C1C1F"
primary: "#ECEBE7"
primary-foreground: "#0A0A0B"
secondary: "#1C1C1F"
muted: "#1C1C1F"
muted-foreground: "#909095"
accent: "#1C1C1F"
border: "rgb(236 235 231 / 10%)"
input: "rgb(236 235 231 / 16%)"
ring: "#909095"
destructive: "#FF6467"

# ── Marketing studio (apps/web/components/studio/studio.css, scoped to .er-studio) ──

carbon: "#0A0A0B" # page canvas
graphite: "#131315" # card plane
slate: "#1C1C1F" # nested fill, popovers, hover
steel: "#26262A" # active fill
bone: "#ECEBE7" # primary text and primary action
ash: "#909095" # secondary text
smoke: "#606065" # disabled, tertiary
line: "rgb(236 235 231 / 10%)"
line-strong: "rgb(236 235 231 / 22%)"
paper: "#F3F2EE" # the one light plane (product photos, sheet backgrounds)
ink: "#0A0A0B" # text on paper
axis-x: "#F2555A" # XYZ gizmo, red
axis-y: "#8BD450" # XYZ gizmo, green
axis-z: "#4D8DFF" # XYZ gizmo, blue

# ── Mobile (apps/mobile/lib/theme.ts) ────────────────────────────────────

# Mobile retains its own light/dark zinc roles as plain hex for React Native, plus success.

success: "#16A34A / #4ADE80"

typography:
product:
fontFamily: "Geist Sans (geist/font/sans), Geist Mono for numbers and ids"
note: Tailwind scale. Body is text-sm, page titles text-2xl, nothing under text-xs.
studio-display:
fontFamily: "Mona Sans (variable, weight 200-900, width 75-125%)"
note: Headlines use the wider cuts. Fluid sizes with clamp().
studio-data:
fontFamily: "Martian Mono (variable)"
note: Sizes, counts, units, credit prices and the labels inside the viewports.

rounded:
product: "--radius 0.625rem; sm = radius - 4px, md = radius - 2px, lg = radius, xl = radius + 4px"
studio: "--radius 0.5rem"

spacing:
control-height: "32 (sm) / 36 (default) / 40 (lg)"
icon: "16px in controls, lucide-react only"
studio-gutter: "clamp(20px, 2.8vw, 40px)"
studio-nav: "3.5rem"
---

## Overview

easyrender sells a result a buyer can judge at a glance: a product photo becomes a 3D model that
spins and opens in AR. The interface stays out of the way of that result.

- The product surface is shadcn (new-york style, `lucide` icons). Every web route is always dark
  and has no theme switcher, including localized pages, auth and the signed-in app.
- Chrome is graphite on carbon, type is bone, and colour comes only from the rendered object
  and the red, green and blue axes of the gizmo.
- Both surfaces read the same shadcn variables (`--background`, `--primary`, ...). Studio colour
  aliases point to these global tokens. `body:has(.er-studio)` only adjusts radius and typography.
  Existing shadcn `dark:` variants apply unconditionally through the root selector in `globals.css`;
  no web theme depends on `prefers-color-scheme`.

Source of truth: `apps/web/app/globals.css` for the product tokens, `apps/web/components/studio/studio.css`
for the studio tokens, `apps/mobile/lib/theme.ts` for mobile. When a value changes there, change it
here in the same PR.

## Components

shadcn components in `apps/web/components/ui` are the only controls. Add new ones with the shadcn
CLI (`components.json` is configured), then edit.

- **Never raw HTML controls.** `<button>`, `<input>`, `<textarea>`, `<select>`, `<dialog>`,
  `<table>` and `<hr>` fail `bun run check:ui-guards`. The guard keeps an allowlist of the ones
  that predate it; counts only go down, never up.
- Navigation is a link, an action is a `Button`. Never nest a `Button` in a `Button`.
- Primary action is `variant="default"`. One primary action per view.
- Forms: `Label` + `Input` / `Textarea`, errors in `Alert` or under the field in
  `text-destructive`. Dialogs use `Dialog`; tabs use `Tabs`; credit and usage meters use `Progress`.
- Cards use `Card`. Do not nest a card inside a card.
- Icons are `lucide-react`, 16px in controls.
- Studio pages may use the studio classes (`.btn`, `.btn--solid`, `.btn--ghost`, `.prompt`,
  `.spec`, ...) from `studio.css`, scoped under `.er-studio`. Do not use them outside the studio.

## Colour

- Use semantic tokens (`bg-background`, `text-muted-foreground`, `border`), never a hex value or a
  Tailwind palette colour such as `bg-zinc-900`, in product components.
- Do not add `dark:` variants or Tailwind palette colours (`bg-zinc-300`) to product code. The
  semantic tokens already provide the always-dark palette.
- Photos, diagrams, angle sheets and QR codes may retain a light canvas inside a rounded,
  bordered media frame. Preserve image colours and pair any text on paper with ink.
- Chrome is greyscale. Colour belongs to the 3D object, the axis gizmo, and `destructive` for
  errors. Do not add brand accents, glows or decorative gradients to chrome.
- Studio: pick a step by its job (carbon canvas, graphite card, slate hover, steel selected). Put
  text on `paper` only with `ink`.
- Colour modifiers use the usual `/5 /10 /20 /40 /50 /60 /70 /80 /90` stops.

Admin analytics adds semantic `success` for favorable KPI deltas (paired with arrows and text),
and five `chart-*` data-series tokens in `globals.css`: one muted hue each (blue, green, amber,
pink, coral) at the same lightness, so no series reads as another on carbon. These are data
encodings, not chrome accents. Each series takes the next token in order and is also named
directly on its line, never by colour alone; legends and toggles carry the same dot, and the
previous period is dashed.

## Typography

- Product: Geist Sans, Geist Mono for ids, sizes and credit counts. `text-sm` for body,
  `text-xs` is the floor. No arbitrary sizes such as `text-[11px]` in product code.
- Studio: Mona Sans for text and headlines, Martian Mono for data. Sizes are fluid (`clamp()`),
  set in `studio.css`.
- Numbers that line up (prices, credits, balances) use `tabular-nums`.

## Layout

- The signed-in app has its own shell (`components/app-shell`): a thin icon rail with three
  destinations, Library, Agent and Account (Account sits at the bottom), the page in one rounded
  block, and a left drawer where a page has a list of its own. It has no marketing header; below
  `md` the rail becomes a bottom bar with the same three items and the drawer is hidden. The drawer
  resizes by dragging the handle (shadcn `Resizable`, width in pixels, saved per browser), snaps
  shut when dragged below its minimum, and toggles from the logo. Admin has its own shell with no
  drawers. Marketing pages use the site header and footer (`site-chrome.tsx`).
- The Library is home. `/dashboard` and `/overview` redirect to it. The drop tile, Upload and
  Generate are the way in, so there is no Overview page. Its drawer holds the filters and folders.
- The Agent is a page: the chat list in the left drawer (New chat first, then the chats), the
  thread and the composer in the page. Below `md` the list opens from a Chats button. It has no
  intro and no footnote.
- Settings (Account, Credits and Connectors) are reached from the Account rail item. Their list is
  in the left drawer, drawn like the Agent's chat list (a tile, a title, one line under it, the
  current page highlighted): the app has one kind of side list, not a second menu. Below `md`,
  where the drawers are hidden, the same pages sit at the top of the page as one segmented row of
  links (`SettingsSwitcher`), not a stack of tiles. Settings never use tabs. The app top bar is
  icons only: no page title and no breadcrumb, the rail's active item and the page itself say
  where you are. It carries the balance as a pill (coin and number, a link to Credits) next to the
  language switch and the account menu (below `md` the menu is gone, because Account is in the
  bottom bar); the menu drops its balance line while the pill is there and keeps it only when the
  balance could not be read. The marketing header shows the balance as a pill on the account
  menu, and below the `sm` breakpoint in the phone menu, because that row has no room for another
  control. The rail does not repeat it.
- A render opens as a dialog over the Library, like the Claude desktop app: the app stays under a
  dimmed backdrop and the dialog is centred (at most about 1120 by 860px, a sheet from the bottom
  edge below `md`). The address follows it (`/library/{id}`, an intercepting route) and it closes
  on the close icon, Esc or a click on the backdrop. The header is the title, the status badge, the
  public gallery switch, a "..." menu (rename, delete), the expand icon and the close icon. The body
  is the viewer with Download, then the tabs Materials, Size, Use it and Photos, with the feedback
  below the tools; beside it (below it on a phone) the input photo, the generated views with
  Upscale, the History and the details.
- While the owner reviews the angles (a ready preview, no model yet) the next step leads: the build
  card, one card whether the balance covers the model or not, is at the top of the right column, on
  screen on arrival at 1440 by 900. Below it come the input photo, the History and the details; the
  tools that correct the sheet are in their own card under it. Below `lg` the order is the sheet, the
  build card, the sheet's tools, then the rest. It is the same order in the page for keyboard and
  screen readers.
- The expand icon opens the same layout as a page, `/r/{id}`, inline in the app shell: only a back
  arrow to the Library replaces the dialog's icons, and there is no renders list, no top bar tabs
  and no right panel. A direct load or a refresh of `/library/{id}` lands on that page. A failed
  render uses the same dialog and page: the reason, whether credits came back, and Retry. A shared
  link (`/r/{id}` for a visitor) keeps the marketing frame.
- Product photos have no page and no rail item. A render's Photos tab (next to Materials, Size and
  Use it) makes them from the render's photo, with the cost on its button, and each set is a tile
  in the Library that opens its nine views. `/views` redirects to the Library.
- The rail peek is a shadcn `HoverCard`: short delays, closes on click and navigation, and never
  opens for the active item. The Agent has none.
- Product pages sit in a centred column inside that shell. Do not choose columns from viewport
  breakpoints when the page column is what constrains the grid.
- Controls snap to 32 / 36 / 40px. Nothing tappable is under 32px, text links and tab triggers
  included.
- Tab titles read "Page · Easy Render" in the app, the admin and sign-in. Marketing keeps its own.
- Every page works at 375px wide. The mobile web and the Expo app are first-class surfaces
  because shoppers and agents capture products on a phone.
- 3D viewers (`model-viewer.tsx`) keep a fixed aspect ratio and never resize the page while a
  model loads.

## Motion

- Motion is short, 150-250ms, and only explains a state change. The studio uses
  `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Honour `prefers-reduced-motion`: the float animations in `globals.css` already do. New
  animation has to.

## States

Every view that loads data shows loading, empty, success and error. A render in progress shows
its real status from the pipeline (preview, sheet, building) and never a fake percentage. An
error says what failed and whether credits were refunded.

## Money and credits

- Credits are the only unit shown in the product. Credit prices, plan sizes and render costs live in
  `packages/harness/src/pricing.ts`; never hard-code them in a component or in this file.
- Show the cost on the button that spends it ("Build 3D, N credits", with N from the quote) before the click.

## Internationalisation

All copy lives in `apps/web/messages/{en,es,de,fr,it,pt}.json` and is read with `next-intl`. A new
string is added to all six files in the same PR; the three email namespaces are en and es only (see
`apps/web/lib/messages.test.ts`). Layouts have to survive Spanish, German and French, which run
about 20% longer than English.

## Do's and Don'ts

- **Do** reach for an existing shadcn component first.
- **Do** emulate both light and dark OS preferences and verify the site stays dark at 375px and
  desktop whenever chrome changes. The site is always dark, so a screenshot set is 375px and
  desktop, each under both OS colour preferences. Say which browser checks were not run.
- **Do** keep copy in the message files.
- **Don't** add a raw HTML control, a hex colour, a palette colour or a `dark:` variant to product code.
- **Don't** add a new font, a new accent colour, or a second component library.
- **Don't** hard-code a price or a credit amount in a component.
- **Don't** show a model as done before `get_render` says so.
- **Don't** put studio classes in product pages or duplicate shared colour tokens in `studio.css`.

## UI review checkpoints

For a change to shared components, empty states or motion, check the real task in empty,
loading, success and error states, with keyboard focus, touch, narrow layouts, both OS colour
preferences (the site stays dark in each) and reduced motion. Use a Before/After table with source locations and user impact in
the PR. Browser checks that were not run are marked unverified; reading the source is not visual
approval.
