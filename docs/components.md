# Components

Every component is typed (no `any`), accessible, and a Server Component unless it needs interaction.
Live catalogue: run the app and open `/dev/components` (hidden in production unless `NEXT_PUBLIC_ENABLE_DEV_PAGES=true`).

## Layout (`src/components/layout`)

| Component         | Kind                | Notes                                                                                                                                                                                                                                                  |
| ----------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `SiteHeader`      | client              | Fixed pill nav. Hides on scroll down, returns on scroll up, shadow once scrolled. Mega menus open on hover (mouse) or click, close on Escape and outside press. Below 1060px it becomes a drawer. Menu content comes from `src/content/navigation.ts`. |
| `MegaMenus`       | client (via header) | `SolutionsMega`, `EmployersMega`, `ProfessionalsMega`, `ResourcesMega`. Closed panels are `inert` and invisible, so they are not focusable.                                                                                                            |
| `MobileDrawer`    | client (via header) | Full-screen accordion menu. `inert` while closed.                                                                                                                                                                                                      |
| `SiteFooter`      | server              | CTA, about, facts, link columns, wordmark, legal. Content from `src/content/footer.ts`.                                                                                                                                                                |
| `FooterWordmark`  | client              | Measures its font size so the text spans the content width; letters rise in on scroll.                                                                                                                                                                 |
| `NewsletterForm`  | client              | react-hook-form + zod, submits through `services/newsletter.ts`, success via toast, errors inline.                                                                                                                                                     |
| `Container`       | server              | 1240px content width with 24px gutters.                                                                                                                                                                                                                |
| `Section`         | server              | 96px vertical padding (64px tight or on mobile), tones: white, cream, green, dark.                                                                                                                                                                     |
| `DashboardLayout` | server              | Sidebar, top bar and workspace switcher slot. Structure only; styled to match the reference in Phase 6.                                                                                                                                                |

The public frame (loader, progress bar, cursor, smooth scroll, header, footer, back-to-top, toast provider) is `src/app/(marketing)/layout.tsx`.

## UI primitives (`src/components/ui`)

| Component                                 | Kind   | Notes                                                                                                                                                                       |
| ----------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`                                  | server | Variants green, yellow, outline, white, ghost; sizes md, sm. Link when given `href` (external links open safely), otherwise a `<button>`. `magnetic` adds the pointer pull. |
| `Heading`                                 | server | `lines` array, yellow second line, word-masked for the reveal. Warns in development if a line ends in a full stop.                                                          |
| `Eyebrow`, `Text`                         | server | Small label with yellow dash, and lead/body/small paragraphs.                                                                                                               |
| `Badge`, `Chip`, `Card`                   | server | `Card` takes `spotlight` and `tilt` for the hover glow and 3D lean.                                                                                                         |
| `Avatar`, `AvatarStack`                   | server | Photo or initials fallback.                                                                                                                                                 |
| `LogoMark`, `Icon`                        | server | Brand mark (dark or light) and stroke icons drawn from typed shape data in `src/content/icons.ts`.                                                                          |
| `Field`                                   | server | Label, hint and error around one control. Sets `id`, `aria-invalid` and `aria-describedby`.                                                                                 |
| `Input`, `Textarea`, `Select`, `Checkbox` | server | Shared look in `controlStyles.ts`. `Select` is native for now (see open questions).                                                                                         |
| `Toggle`                                  | client | Radix Switch.                                                                                                                                                               |
| `Tabs`                                    | client | Radix Tabs in the pill style, optional auto-advance that stops after the visitor chooses.                                                                                   |
| `Accordion`                               | client | Radix Accordion, one open at a time, grid-rows height animation, rotating plus.                                                                                             |
| `Modal`                                   | client | Radix Dialog with focus trap, Escape, scroll lock.                                                                                                                          |
| `ToastProvider`, `useToast`               | client | One live-region toast, 2.8 seconds.                                                                                                                                         |
| `Dropdown`                                | client | Radix DropdownMenu with arrow-key navigation.                                                                                                                               |

## Animation components (`src/animations`)

See [animations.md](animations.md). Wrappers: `Reveal`, `SplitReveal`, `Parallax`, `Magnetic`, `Spotlight`, `Marquee`, `CountUp`, plus page-level `SmoothScroll`, `PageLoader`, `ScrollProgress`, `Cursor`, `BackToTop`.

## Adding a component

1. Put it in the right folder (`ui` for primitives, `sections` for page sections).
2. Type the props. Use token classes (`bg-green`, `text-muted`), not hex values.
3. Keep it a Server Component. Add `"use client"` only for state, effects or event handlers.
4. Add a test for any logic or state (`Name.test.tsx` next to it).
5. Add it to `/dev/components`.

## Phase 3 additions

| Component        | Path                    | Purpose                                                                                                    |
| ---------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------- |
| `AudienceToggle` | `ui/AudienceToggle.tsx` | Two-option radiogroup pill, light and dark variants                                                        |
| `Disclosure`     | `ui/Disclosure.tsx`     | Controlled single-open accordion built on Radix, with plus marker                                          |
| `SectionHead`    | `ui/SectionHead.tsx`    | Section heading block: split, centred or left layouts, optional lead and action                            |
| `Glyph`          | `ui/Glyph.tsx`          | Single-path stroke icons keyed by name (`content/glyphs.ts`)                                               |
| Home sections    | `sections/home/*`       | One component per home section. Each takes typed content from `content/home.ts` through `services/home.ts` |

Home copy lives in `src/content/home.ts` (typed by `src/types/home.ts`). Pages read it through `getHomeContent()`; never import the content file directly. Wrap words in `**double asterisks**` in a heading string to make them brand yellow.

## Phase 4: page blocks and templates

Pages are data (`src/content/pages/<slug>.ts`) rendered by `src/components/blocks/PageRenderer.tsx`. Each block type has one component:

- `HeroBlock`, `CardsBlock` (cards, bento, pricing plans), `StepsBlock`, `SplitBlock` (features, checklist, FAQ or inquiry form beside text and an optional image), `MiscBlocks` (marquee, statement, stats, table, jobs, pipeline, note, CTA, legal)
- `AiBlocks`: `ToolGrid` and `AiPlans` (monthly/yearly switch, "show all tools")
- `InquiryForm` builds a form from a `FormSpec` and validates with `src/lib/validation/inquiry.ts`
- `src/components/projects`: `ProjectCard`, `ProjectDetail` (Radix tabs)

See `docs/templates.md` for which pages use which template.

## Workforce management blocks (Phase 5)

The HR pages show pretend product screens. Their data model is `src/types/mock.ts` (`MockApp` holds tabs and panes; each pane is a list of `MockWidget` values such as `kpis`, `list`, `table`, `board`, `gantt`, `schedule`, `org`, `chat`).

| Piece                             | File                                   | Notes                                                                            |
| --------------------------------- | -------------------------------------- | -------------------------------------------------------------------------------- |
| `MockApp`                         | `components/product/MockApp.tsx`       | Window chrome, optional Radix tabs. Client component                             |
| `MockWidgetView`                  | `components/product/MockWidgets.tsx`   | One switch over the widget kinds. The checklist is interactive                   |
| `Spotlight`                       | `components/blocks/HrBlocks.tsx`       | Feature list beside a preview; `flip` swaps the sides                            |
| `Ecosystem`                       | `components/blocks/HrBlocks.tsx`       | Hub and module cards                                                             |
| `Band`, `Mission`                 | `components/blocks/HrBlocks.tsx`       | Heading panel with buttons; mission text with a picture                          |
| `ProductTabs`, `Journey`, `Tiers` | `components/blocks/HrClient.tsx`       | Radix tabs. `Tiers` also has the enterprise feature panel and the package picker |
| `TalentShowcase`                  | `components/blocks/TalentShowcase.tsx` | Talent cards read through `getTalent`                                            |

Styling for the mini screens lives in `src/styles/mock.css` (`.mock-*`). It uses fixed pixel sizes on purpose, because it draws a small app inside the page; colours come from the tokens.

## Job and freelance boards (Phase 5)

| Piece                      | File                                     | Notes                                                                                             |
| -------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `JobBoard`                 | `components/boards/JobBoard.tsx`         | Search, five filter menus, sort, preview pane (sheet below 900px), save and apply. Client         |
| `CompanyExplorer`          | `components/boards/CompanyExplorer.tsx`  | Featured carousel, three highlight rows, filtered list, company dialog, follow. Client            |
| `TalentFinder`, `fitScore` | `components/boards/TalentFinder.tsx`     | Browse and match modes, fit score ranking, intro video and invite dialogs. Client                 |
| `FreelanceBoard`           | `components/boards/FreelanceBoard.tsx`   | For You, All Jobs and Saved Jobs tabs with filters. Read through `FreelanceBoardSection`          |
| `LayoutRenderer`           | `components/blocks/LayoutRenderer.tsx`   | Renders a stored element tree (`layout` block). Buttons use the site `Button`, links use `Link`   |
| `LayoutBehaviours`         | `components/blocks/LayoutBehaviours.tsx` | Data-attribute behaviours for those trees: search chips, carousel arrows, price switch, demo form |
| `useStoredRecord`          | `hooks/useStoredRecord.ts`               | Saved roles and followed companies in localStorage, via `useSyncExternalStore`                    |

Records live in `content/data` (`jobs`, `companies`, `freelanceJobs`, `finderTalent`, `finderJobs`) and are read through `services/boards.ts`. Copy for the three own-route boards is in `content/boards.ts`. Styles are in `src/styles/boards.css` (`jb-`, `ft-`, `fl-`, `ff-`, `fc-`, `fw-` prefixes); wrap board pages in `data-board` so text uses the same default line height as the reference.

## Dashboards (Phase 6)

The two workspaces live under `app/app/{employer,freelancer}` with their own layout (no marketing header or footer).

| Piece                   | File                                           | Notes                                                                                       |
| ----------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `WorkspaceLayout`       | `components/dashboard/WorkspaceLayout.tsx`     | Server component. Loads data with `getWorkspace(kind)` and wraps the shell in the provider  |
| `WorkspaceProvider`     | `components/dashboard/WorkspaceProvider.tsx`   | Context for data, reducer state, toast and the Radix modal. Renders the `.ap-root` element  |
| `WorkspaceShell`        | `components/dashboard/WorkspaceShell.tsx`      | Sidebar, workspace switcher, top bar, notes and account menus, mobile drawer                |
| `WorkspaceView`         | `components/dashboard/WorkspaceView.tsx`       | Maps `kind` and view slug to a view in `components/dashboard/views`                         |
| `workspaceReducer`      | `components/dashboard/workspaceReducer.ts`     | Saved jobs, proposals, talent status, posted jobs, tasks, chat. In memory, resets on reload |
| `HashRedirect`          | `components/dashboard/HashRedirect.tsx`        | Sends old `#jobs` links to `/app/employer/jobs`                                             |
| `FreelancerProfileView` | `components/profile/FreelancerProfileView.tsx` | Public profile with tabs, hire, message, book-a-call and video dialogs                      |

Data: `content/data/dashboard.ts`, `content/dashboardCopy.ts`, `content/data/freelancerProfiles.ts`, read through `services/dashboard.ts` and `services/freelancers.ts`. Styles: `styles/dashboard.css` (every selector scoped to `.ap-root`, loaded only by the dashboard layout) and `styles/profile.css` (`pf-` prefix).

### Connecting a backend

Every page reads through a function in `src/services`. To use real data, replace the body of `getWorkspace`, `getFreelancerProfile`, `listFreelancerIds`, `getSimilarFreelancers` (and the board functions in `services/boards.ts`) with `fetch` calls to the API; the types in `src/types` are the contract. Writes (publish job, send proposal, hire, message) currently go through the reducer; swap those dispatches for service calls when endpoints exist.

## Cursor

`animations/Cursor.tsx` is a talent-network cursor: yellow core, trailing green ring with a verified tick and an orbiting satellite, two lagging nodes. The ring becomes a HIRE, APPLY or PROFILE pill over the matching service links (`moodFor`), shows VIEW or DRAG for `data-cursor`, an arrow over other controls and a caret bar over text fields. Styles are in `styles/effects.css`. It only renders for fine pointers without reduced motion.
