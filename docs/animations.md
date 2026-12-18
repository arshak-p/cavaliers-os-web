# Animations and interactions

Inventory of every effect in `reference/site.js` and `reference/site.css`, and where it lives in the app.
"Phase" is when it is built. All effects follow the rules at the bottom.

| Effect                                                               | Reference                     | Implementation                                                                                        | Phase |
| -------------------------------------------------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------- | ----- |
| Smooth scroll (Lenis synced to ScrollTrigger via `gsap.ticker`)      | `site.js` smooth scroll       | `<SmoothScroll>`                                                                                      | 2     |
| Page loader (green screen, spinning logo, counter, once per session) | `#loader`                     | `<PageLoader>`                                                                                        | 2     |
| Scroll progress bar (yellow, top)                                    | `#progress`                   | `<ScrollProgress>`                                                                                    | 2     |
| Custom cursor (ring that grows on interactive elements)              | `#cur`                        | `<Cursor>`                                                                                            | 2     |
| Back-to-top button (after 900px)                                     | `#totop`                      | `<BackToTop>`                                                                                         | 2     |
| Nav hides on scroll down, shows on scroll up                         | `#nav.hide`                   | `<SiteHeader>`                                                                                        | 2     |
| Nav link underline (yellow, draws from left)                         | `#nav .menu>*:after`          | `.nav-link` in `effects.css`                                                                          | 2     |
| Mega menus (open on hover or click, stagger fade-up)                 | `.mega`                       | `<SiteHeader>`                                                                                        | 2     |
| Mobile drawer (slides down, details accordion)                       | `#drawer`                     | `<SiteHeader>`                                                                                        | 2     |
| Heading reveal (words slide up)                                      | `.split-h`                    | `<Heading>` and `useSplitReveal`                                                                      | 2     |
| Fade-up reveals and stagger groups                                   | `.rv`, `.stag`                | `<Reveal>` (with `stagger`), `useReveal`                                                              | 2     |
| Counters (count up when visible)                                     | `[data-count]`                | `<CountUp>`                                                                                           | 2     |
| Image parallax inside its frame                                      | `.par img`                    | `useParallax`                                                                                         | 2     |
| Magnetic buttons                                                     | `.mag`                        | `useMagnetic`, `<Magnetic>`                                                                           | 2     |
| Card spotlight glow following the mouse                              | `.card:before`, `--mx` `--my` | `useSpotlight`                                                                                        | 2     |
| Card 3D tilt (reference has the tilt3d module)                       | `tilt3d`                      | `useSpotlight` (`tilt` option)                                                                        | 2     |
| Button hover sweep and rotating arrow                                | `.btn:before`, `.btn i`       | CSS in `Button`                                                                                       | 2     |
| Logo and text marquee                                                | `.marq`                       | `<Marquee>`                                                                                           | 2     |
| Accordion (grid-rows height, rotating plus)                          | `.acc-*`                      | `<Accordion>`                                                                                         | 2     |
| Tabs (pill, auto-advance option)                                     | `[data-tabs]`                 | `<Tabs>`                                                                                              | 2     |
| Toast                                                                | `#toast`                      | `<ToastProvider>`                                                                                     | 2     |
| Modal                                                                | `#modal`                      | `<Modal>`                                                                                             | 2     |
| Footer wordmark scaled to content width                              | `fitW`                        | `<FooterWordmark>`                                                                                    | 2     |
| Footer wordmark letters rise in                                      | `.fword`                      | `<FooterWordmark>`                                                                                    | 2     |
| CTA band scale and radius scrub                                      | `.cta`                        | `<CtaBand>`                                                                                           | 3     |
| Hero reveals (lead, buttons, chips, visual clip-path)                | `.hero *`                     | Hero section                                                                                          | 3     |
| Floating shapes, orb rings, blurred blobs                            | `.fl`, hero visuals           | Hero section                                                                                          | 3     |
| Photo cards (slow zoom, caption rise) and gold-edge effects          | `.ph`, `.card`                | Card and sections                                                                                     | 3     |
| Steps line draw, bars, rings                                         | `.steps`, `.bars`, `.ring`    | Sections                                                                                              | 3     |
| Audience toggle sliding pill                                         | home                          | Audience toggle section                                                                               | 3     |
| Case-study slider (autoplay, progress bar, clip-path wipe)           | home                          | Case-study slider                                                                                     | 3     |
| Team cards expand                                                    | home                          | Team cards                                                                                            | 3     |
| Login and sign-up panel swap, animated wave                          | `login.html`                  | Login page                                                                                            | 5     |
| Dashboard drag cards, tabs, sidebar state                            | `app-*.html`                  | Dashboard widgets                                                                                     | 6     |
| Page transition veil (green wipe between pages)                      | `#veil`                       | Not rebuilt: Next.js route transitions are left to the framework. Decision pending, see Phase 2 notes | 2     |

## Rules for every effect

- **Reduced motion:** `prefers-reduced-motion: reduce` disables motion and leaves content visible (no hidden start state).
- **Pointer type:** cursor, magnetic, spotlight and tilt run only when `(pointer: fine)`.
- **Properties:** animate only `transform` and `opacity` (plus `clip-path` for image wipes, as in the reference).
- **Clean-up:** every hook uses `gsap.context()` and reverts it on unmount, which kills its ScrollTrigger instances too.
- **Loading:** GSAP and Lenis are imported only inside client components under `src/animations`. Pages never call GSAP directly.
- **Layout shift:** hidden start states use `transform`/`opacity`, so no layout shift. Measure CLS in the Phase 7 Lighthouse pass.

## Phase 3: home page behaviours

| Behaviour                                   | Component                          | Notes                                                                                                                                                            |
| ------------------------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Audience toggle (Hiring / Looking for work) | `AudienceToggle`                   | Sliding pill, `transform` only. Drives the problem finder filters and the solutions slider order                                                                 |
| Problem finder accordion                    | `ProblemFinder`, `Disclosure`      | Grid-rows height transition, plus/close marker rotates 135°                                                                                                      |
| Pinned horizontal solutions slider          | `SolutionSlider`                   | GSAP ScrollTrigger pin and scrub on 1024px and up with motion allowed. Native scroll-snap row below that or under reduced motion                                 |
| Count-up numbers                            | `NumbersSection`                   | Reuses `CountUp`; final value rendered when motion is reduced                                                                                                    |
| Vetting bars and process steps              | `VettingSection`, `ProcessSection` | Start when in view (`useInView`); no hidden state under reduced motion                                                                                           |
| Testimonial deck                            | `TestimonialDeck`                  | Pointer drag, throw and shuffle on md and up (pointer events, `transform` only). Plain list on mobile. Start poses are rounded so server and client markup match |
| Case study autoplay                         | `CaseStudiesSection`               | 7 second bar, pauses on hover or focus, off under reduced motion                                                                                                 |
| Team accordion cards                        | `TeamSection`                      | Width change on the active card, content fades                                                                                                                   |
| Hover lifts, orbs, floats                   | `effects.css`                      | `.fx-float`, `.fx-orb`, `.ink`, marquee pause on hover                                                                                                           |
