# Tech Spec — Harini Senthil Kumar Portfolio

## Dependencies

### Production

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^19.0.0 | UI framework |
| `react-dom` | ^19.0.0 | DOM renderer |
| `gsap` | ^3.12.7 | Animation engine, ScrollTrigger, timeline sequencing |
| `lenis` | ^1.2.3 | Smooth scroll with inertia |
| `lucide-react` | ^0.469.0 | Icon library |

### Dev

| Package | Version | Purpose |
|---------|---------|---------|
| `vite` | ^6.3.0 | Build tool |
| `@vitejs/plugin-react` | ^4.4.0 | React support for Vite |
| `tailwindcss` | ^4.1.0 | Utility CSS |
| `@tailwindcss/vite` | ^4.1.0 | Tailwind Vite integration |
| `typescript` | ^5.7.0 | Type safety |
| `@types/react` | ^19.0.0 | React types |
| `@types/react-dom` | ^19.0.0 | ReactDOM types |

---

## Component Inventory

### Layout

| Component | Source | Reuse |
|-----------|--------|-------|
| `Navbar` | Custom | Single instance, fixed position |
| `PlantSeedWidget` | Custom | Fixed bottom-right, opens modal |
| `CommunityGardenModal` | Custom | Portal-rendered overlay |

### Sections (page order)

| Component | Notes |
|-----------|-------|
| `HeroSection` | Composite collage — ID card, lanyard, todo list, folder grid, stamp, sticky note. All sub-elements are internal (not exported). |
| `LogoMarquee` | Infinite horizontal scroll of logos with CSS mask fade edges |
| `StatsSection` | White card with ruler edge, heading, 3-column stat counters |
| `ProcessSection` | 4 colored sticky notes in a row |
| `WorkFinderSection` | macOS Finder window mockup with sidebar + folder grid |
| `TestimonialsSection` | Heading + 3-column paper-style testimonial cards |
| `SocialSection` | Heading + social links row + circular GoToTop button |
| `FooterSection` | Info bar, CTA+links, divider, large name, status marquee, copyright |

### Reusable Components

| Component | Source | Used By |
|-----------|--------|---------|
| `DotGridBackground` | CSS radial-gradient | Global (applied to main wrapper) |
| `AnimatedCounter` | GSAP + ScrollTrigger | StatsSection |
| `InfiniteMarquee` | CSS translateX animation | LogoMarquee, FooterSection |
| `StickyNote` | Custom styled div | ProcessSection, StatsSection (WIP note) |
| `PaperCard` | Custom styled div | TestimonialsSection |

### Hooks

| Hook | Purpose |
|------|---------|
| `useLenis` | Initialize Lenis smooth scroll, expose instance for scroll-to |
| `useScrollAnimation` | GSAP ScrollTrigger fade-in-up pattern for any element |
| `useLiveClock` | Returns live time string (HH:MM:SS AM/PM) and date string |

---

## Animation Implementation

| Animation | Library / Approach | Implementation | Complexity |
|-----------|-------------------|----------------|------------|
| Dot-grid background | CSS | `radial-gradient` on `::before` pseudo-element, `background-size: 24px 24px` | Low |
| Lanyard sway | CSS `@keyframes` | `rotate(-1deg)` ↔ `rotate(1deg)`, 4s ease-in-out infinite | Low |
| ID card swing-in | GSAP timeline | `from({ rotate: -5, y: -20 })` on mount, 800ms ease-out | Low |
| Hero elements stagger reveal | GSAP timeline | `from({ opacity: 0, y: 20 })` stagger 100ms after card settles | Low |
| Logo marquee infinite scroll | CSS `@keyframes` | `translateX(0)` → `translateX(-50%)`, 20s linear infinite. Duplicate content for seamless loop. | Low |
| Stats card scroll reveal | GSAP ScrollTrigger | `from({ opacity: 0, scale: 0.95 })`, trigger at "top 80%" | Low |
| **Animated stat counters** | **GSAP + ScrollTrigger** | `gsap.to` on a proxy object, `onUpdate` writes `Math.round()` to state. `snap: 1` for integers. Stagger 200ms between three stats. | **High** |
| Handwritten text draw-in | GSAP ScrollTrigger | `from({ opacity: 0, x: -20 })` with slight rotation settle | Low |
| Process notes fly-in | GSAP ScrollTrigger | `from({ opacity: 0, y: 40 })` stagger 150ms, each note rotates to final position | Medium |
| Process notes float | CSS `@keyframes` | `translateY(-3px)` ↔ `translateY(3px)`, 3s ease-in-out infinite, different `animation-delay` per note | Low |
| Finder window slide-up | GSAP ScrollTrigger | `from({ opacity: 0, y: 60 })` | Low |
| Testimonial cards slide-in | GSAP ScrollTrigger | `from({ opacity: 0, y: 50 })` stagger 200ms | Low |
| Circular text rotation (Go To Top) | CSS `@keyframes` | SVG `<textPath>` or absolutely positioned spans arranged radially, rotate 360° over 20s linear infinite | Medium |
| Status marquee scroll | CSS `@keyframes` | Same technique as logo marquee | Low |
| Footer name parallax | GSAP ScrollTrigger | `scrub: true`, translateY shifts based on scroll position | Low |
| Plant a seed bobbing | CSS `@keyframes` | `translateY(-4px)` ↔ `translateY(4px)`, 2s ease-in-out infinite | Low |
| Modal open/close | CSS transitions | Overlay: opacity 0→1 300ms. Modal card: scale(0.95)→scale(1) + opacity, 200ms ease-out | Low |
| Smooth scroll | Lenis | Global initialization, `lenis.scrollTo()` for anchor links | Low |
| Nav link underline hover | CSS | `::after` pseudo-element, `width: 0→100%`, 200ms | Low |
| Button/card hover states | CSS `transition` | `transition: all 200ms ease` on transform, box-shadow, background-color | Low |
| Folder hover scale | CSS `transition` | `transform: scale(1.08)`, box-shadow increase, 200ms | Low |

---

## State & Logic Plan

### Lenis ↔ GSAP ScrollTrigger Integration

Lenis must drive ScrollTrigger's scroll position. On every Lenis `scroll` event, call `ScrollTrigger.update()`. This bridges smooth scroll with GSAP's scroll-triggered animations.

### Animated Counter — Proxy Pattern

Stat counters cannot animate React state directly (performance). Use GSAP's object tween:

1. Create a ref holding `{ userGrowth: 0, usersReached: 0, features: 0 }`
2. On ScrollTrigger enter, run `gsap.to(proxyRef.current, { userGrowth: 100, ... })`
3. In `onUpdate`, read proxy values and set React state (throttled to raf)
4. Use `snap: { userGrowth: 1, ... }` for integer snapping

### Live Clock

Simple `setInterval` (1000ms) updating formatted time/date strings. Use `Intl.DateTimeFormat` for locale-aware formatting matching the reference.

### Clipboard Copy

Native `navigator.clipboard.writeText()`. Show temporary "Copied!" tooltip via local state + `setTimeout`.

### Modal Focus Trap

When modal opens: focus the input field. On Escape or overlay click: close modal, restore focus to trigger button. Use a ref for the input and a simple `useEffect` keydown listener.

---

## Other Key Decisions

### No shadcn/ui

The design is entirely bespoke with no standard UI patterns (no forms, tables, dialogs that benefit from shadcn primitives). Every element has a unique skeuomorphic style. Custom components are simpler than overriding shadcn defaults.

### macOS Folder Icons — Custom SVG

The Finder section requires specific macOS-style folder icons with blue gradient and subtle detail. These are best as inline SVGs for crisp rendering at any size and hover state control. The `lucide-react` `Folder` icon is too generic.

### Circular "GO TO TOP" Text — SVG `<textPath>`

Arranging text radially around a circle is most precise with SVG: define a circular path, use `<textPath>` with repeated "GO TO TOP · ", rotate the entire SVG container continuously.

### Dot Grid — Pure CSS, No Asset

Implement as `background-image: radial-gradient(circle, var(--dot-grid) 1.5px, transparent 1.5px)` with `background-size: 24px 24px`. This avoids an image request and scales perfectly.

### Postage Stamp Zigzag Border — CSS mask or clip-path

The stamp's perforated edge can be achieved with a CSS `mask` using a repeating linear gradient pattern, or via SVG `clipPath` with a zigzag path. SVG approach is more reliable cross-browser.

### Handwritten Fonts — Google Fonts

Load `Caveat` and `Kalam` from Google Fonts for the script/handwritten text elements. `Kalam` for the ID card name (more calligraphic), `Caveat` for section accents and footer name (more casual).
