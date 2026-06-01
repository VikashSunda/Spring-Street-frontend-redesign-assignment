import type { Config } from "tailwindcss";

// ─────────────────────────────────────────────────────────────────────────────
// SPRING STREET — TAILWIND DESIGN SYSTEM
// Editorial Dark · Precision Finance · v1.0
//
// USAGE RULE: Zero hardcoded hex values in component files.
// Every color, font, size, shadow, and animation lives here.
// ─────────────────────────────────────────────────────────────────────────────

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  // Dark mode via class strategy — allows manual toggle
  darkMode: "class",

  theme: {
    // ─── OVERRIDE DEFAULT SCREENS ──────────────────────────────────────────
    screens: {
      sm:  "640px",
      md:  "768px",
      lg:  "1024px",
      xl:  "1280px",
      "2xl": "1440px",
      "3xl": "1600px",
    },

    extend: {
      // ═══════════════════════════════════════════════════════════════════════
      // 1. COLOR SYSTEM
      // ═══════════════════════════════════════════════════════════════════════

      colors: {
        // ─── BACKGROUNDS / CANVAS ────────────────────────────────────────────
        // Usage: bg-canvas, bg-surface, bg-raised, bg-overlay, bg-subtle
        canvas:  "#080E1C",   // The deepest dark — entire page background
        surface: "#0F1829",   // Elevated surfaces — cards float on this
        raised:  "#162236",   // Second elevation — modals, drawers, dropdowns
        overlay: "#1C2D44",   // Third elevation — tooltips, popovers
        subtle:  "#243553",   // Hover backgrounds, subtle separators

        // ─── GOLD ACCENT ─────────────────────────────────────────────────────
        // Usage: text-gold-600 (primary), bg-gold-100 (wash), border-gold-600/20
        // The antique gold that signals premium, not consumer
        gold: {
          50:  "#FEF9EE",   // Near white with gold warmth — light mode tints
          100: "#2C1F0F",   // Deep gold wash — background tints on dark
          200: "#6B4F28",   // Pressed / active states for gold elements
          400: "#A07840",   // Hover state for gold interactive elements
          600: "#C9A96E",   // PRIMARY ACCENT — buttons, labels, borders, links
          800: "#E8CC8C",   // Hover state for gold text, lighter headlines
          950: "#FBF0DC",   // Lightest gold — text on dark gold backgrounds
        },

        // ─── INSTITUTIONAL BLUE ──────────────────────────────────────────────
        // Usage: Regulatory signals, SEBI badges, links in editorial copy
        // Blue is subordinate to gold — used for credentials, not personality
        blue: {
          50:  "#E8F1FC",   // Light mode blue tint
          100: "#0D243F",   // Dark mode blue wash
          200: "#1E4B8C",   // Trust signals, regulatory badge backgrounds
          400: "#2D6CB4",   // Links in body copy
          600: "#4A8FD4",   // Interactive states on blue elements
          800: "#7AB3E8",   // Hover state for blue text
        },

        // ─── WARM IVORY ──────────────────────────────────────────────────────
        // Usage: Light mode surfaces, long-form document sections
        // The warm paper tone — Financial Times, not sterile hospital white
        ivory: {
          100: "#F9F6F0",   // Lightest — light mode page background
          200: "#F2EDE3",   // Light mode card surface
          300: "#E5DDD0",   // Light mode borders, dividers
          400: "#C8B99A",   // Light mode muted text, metadata
        },

        // ─── TEXT ────────────────────────────────────────────────────────────
        // Named text colors for semantic clarity across all components
        // Usage: text-primary, text-secondary, text-tertiary, text-gold
        "text-primary":   "#F0EDE8",   // Warm white body copy — 95% opacity feel
        "text-secondary": "#A8B0C0",   // Supporting copy, labels, metadata
        "text-tertiary":  "#5A6478",   // Placeholder, disabled, legal text
        "text-inverse":   "#0F1829",   // Text on light/gold backgrounds
        "text-gold":      "#C9A96E",   // Accent text, active links, key labels

        // ─── PERFORMANCE / GAIN ──────────────────────────────────────────────
        // Usage: gain-DEFAULT (text/borders), gain-muted (filled backgrounds)
        // Not neon green — warm, confident, readable
        gain: {
          DEFAULT: "#34C47C",   // Primary gain color — percentages, metrics
          mid:     "#2A9D64",   // Secondary — smaller indicators
          muted:   "#1A6040",   // Filled backgrounds — gain badges
          text:    "#7EDBA8",   // Text on dark surfaces — readable green
        },

        // ─── PERFORMANCE / LOSS ──────────────────────────────────────────────
        // Usage: loss-DEFAULT (text/borders), loss-muted (filled backgrounds)
        // Not alarm red — firm, honest, not panicking
        loss: {
          DEFAULT: "#E05252",   // Primary loss color — drawdowns, negative returns
          mid:     "#B83C3C",   // Secondary — smaller indicators
          muted:   "#6B2020",   // Filled backgrounds — loss badges
          text:    "#F0A0A0",   // Text on dark surfaces — readable red
        },

        // ─── WARNING / CAUTION ───────────────────────────────────────────────
        warning: {
          DEFAULT: "#D4922A",   // Risk level warnings, important notices
          bg:      "#2A1E0A",   // Warning surface background
          text:    "#F0B84A",   // Warning text on dark backgrounds
        },

        // ─── INFO ────────────────────────────────────────────────────────────
        info: {
          DEFAULT: "#4A8FD4",   // Informational callouts (reuses blue-600)
          bg:      "#0D1E35",   // Info surface background
        },

        // ─── CHART PALETTE ───────────────────────────────────────────────────
        // Usage: chart-1 through chart-6, chart-benchmark, chart-grid
        // Designed for: distinctness, colorblind safety, dark-background legibility
        chart: {
          "1":         "#C9A96E",   // Gold — Prisma primary series
          "2":         "#4A8FD4",   // Institutional blue — bonds, fixed income
          "3":         "#34C47C",   // Emerald — emerging markets, growth
          "4":         "#9B77CF",   // Violet — alternatives, commodities
          "5":         "#E08C45",   // Amber — real assets, REITs
          "6":         "#5BB8D4",   // Teal — developed markets ex-US
          benchmark:   "#5A6478",   // MSCI World, Nifty 50 — muted reference
          grid:        "#1E2E44",   // Chart grid lines — barely visible
          axis:        "#2E4060",   // Axis lines — slightly more visible than grid
          "tooltip-bg":"#0F1829",   // Tooltip background (matches surface)
        },

        // ─── BORDER ──────────────────────────────────────────────────────────
        // Usage: border-default, border-muted, border-gold
        // (Use /opacity syntax for custom opacities: border-white/[0.06])
        border: {
          default: "rgba(255,255,255,0.08)",   // Standard card border
          muted:   "rgba(255,255,255,0.04)",   // Table row dividers
          gold:    "rgba(201,169,110,0.20)",   // Gold accent border (hover)
        },
      },

      // ═══════════════════════════════════════════════════════════════════════
      // 2. TYPOGRAPHY SYSTEM
      // ═══════════════════════════════════════════════════════════════════════

      fontFamily: {
        // Playfair Display — editorial headlines, fund names, pull quotes
        // Never use for body copy, UI labels, or data
        display: [
          "Playfair Display",
          "Georgia",
          "Times New Roman",
          "serif",
        ],

        // Inter — all body copy, UI labels, navigation, buttons, forms
        // The neutral workhorse — readable, trusted, precise at small sizes
        body: [
          "Inter",
          "Helvetica Neue",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],

        // JetBrains Mono — ALL financial data: returns, prices, weights
        // font-feature-settings applied via .font-data CSS class
        data: [
          "JetBrains Mono",
          "Fira Code",
          "Cascadia Code",
          "Roboto Mono",
          "monospace",
        ],
      },

      // ─── FONT SIZE SCALE ─────────────────────────────────────────────────
      // Three distinct scales — display, body, data — never mixed within a role
      fontSize: {

        // ── Display Scale (Playfair Display) ──────────────────────────────
        "display-2xl": ["6rem",     { lineHeight: "1.0",  letterSpacing: "-0.04em" }],
        "display-xl":  ["4.5rem",   { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-lg":  ["3.5rem",   { lineHeight: "1.1",  letterSpacing: "-0.02em" }],
        "display-md":  ["2.5rem",   { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "display-sm":  ["2rem",     { lineHeight: "1.2",  letterSpacing: "0"       }],
        "display-xs":  ["1.5rem",   { lineHeight: "1.25", letterSpacing: "0"       }],

        // ── Mobile Display (auto-applied at breakpoints via Tailwind) ──────
        "display-2xl-mobile": ["3rem",    { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-xl-mobile":  ["2.5rem",  { lineHeight: "1.1",  letterSpacing: "-0.02em" }],
        "display-lg-mobile":  ["2rem",    { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "display-md-mobile":  ["1.75rem", { lineHeight: "1.2",  letterSpacing: "0"       }],

        // ── Body Scale (Inter) ─────────────────────────────────────────────
        "body-xl": ["1.25rem",   { lineHeight: "1.7"  }],
        "body-lg": ["1.125rem",  { lineHeight: "1.65" }],
        "body-md": ["1rem",      { lineHeight: "1.6"  }],
        "body-sm": ["0.875rem",  { lineHeight: "1.55" }],
        "body-xs": ["0.75rem",   { lineHeight: "1.5"  }],

        // ── Label Scale (Inter, uppercase, tracked) ────────────────────────
        // Always use with: font-semibold uppercase tracking-[0.08em]
        "label-lg": ["0.8125rem",  { lineHeight: "1.4", letterSpacing: "0.08em" }],
        "label-md": ["0.6875rem",  { lineHeight: "1.4", letterSpacing: "0.10em" }],
        "label-sm": ["0.625rem",   { lineHeight: "1.4", letterSpacing: "0.12em" }],

        // ── Data Scale (JetBrains Mono) ────────────────────────────────────
        // All sizes use tabular figures — applied via .font-data CSS class
        "data-hero": ["4rem",     { lineHeight: "1.0"  }],
        "data-xl":   ["2.5rem",   { lineHeight: "1.1"  }],
        "data-lg":   ["1.75rem",  { lineHeight: "1.2"  }],
        "data-md":   ["1.25rem",  { lineHeight: "1.3"  }],
        "data-sm":   ["1rem",     { lineHeight: "1.4"  }],
        "data-xs":   ["0.8125rem",{ lineHeight: "1.4"  }],

        // ── Data Mobile ────────────────────────────────────────────────────
        "data-hero-mobile": ["2.5rem",  { lineHeight: "1.05" }],
        "data-xl-mobile":   ["1.75rem", { lineHeight: "1.15" }],
        "data-lg-mobile":   ["1.25rem", { lineHeight: "1.2"  }],
      },

      fontWeight: {
        // Explicit semantic weights
        "display-black":  "900",
        "display-bold":   "700",
        "display-medium": "500",
        "display-normal": "400",
        "ui-semibold":    "600",
        "ui-medium":      "500",
        "ui-normal":      "400",
        "ui-light":       "300",
        "data-semibold":  "600",
        "data-medium":    "500",
        "data-normal":    "400",
      },

      letterSpacing: {
        "section-label": "0.08em",   // Section labels: PERFORMANCE, HOLDINGS
        "badge":         "0.06em",   // ETF ticker badges, risk badges
        "tight-display": "-0.04em",  // Large Playfair Display headlines
        "data":          "0",        // Mono data — never tracked
      },

      // ═══════════════════════════════════════════════════════════════════════
      // 3. SPACING SCALE
      // ═══════════════════════════════════════════════════════════════════════
      // Extends Tailwind's default scale — all standard values preserved
      // Usage: p-section, gap-card, mt-display-gap etc.

      spacing: {
        // ── Section-level spacing ──────────────────────────────────────────
        "section":       "6rem",    // 96px — vertical section padding desktop
        "section-md":    "4rem",    // 64px — vertical section padding tablet
        "section-sm":    "3rem",    // 48px — vertical section padding mobile
        "section-inner": "2rem",    // 32px — between elements within a section

        // ── Layout spacing ─────────────────────────────────────────────────
        "page-margin":   "3rem",    // 48px — horizontal page margin desktop
        "page-margin-md":"2rem",    // 32px — tablet
        "page-margin-sm":"1.25rem", // 20px — mobile

        // ── Component spacing ──────────────────────────────────────────────
        "card-padding":       "2rem",    // 32px — standard card internal padding
        "card-padding-sm":    "1.5rem",  // 24px — tablet
        "card-padding-xs":    "1.25rem", // 20px — mobile / compact
        "card-padding-lg":    "2.5rem",  // 40px — factsheet cards
        "card-gap":           "1.5rem",  // 24px — gap between card internals
        "card-gap-sm":        "1rem",    // 16px — compact card gap

        // ── Typography spacing ─────────────────────────────────────────────
        "display-gap":        "1rem",    // 16px — section label → headline
        "headline-gap":       "1.5rem",  // 24px — headline → subheadline
        "subhead-content-gap":"3rem",    // 48px — subheadline → content
        "content-cta-gap":    "2.5rem",  // 40px — content → CTA

        // ── Navigation ─────────────────────────────────────────────────────
        "nav-height":    "4rem",    // 64px — fixed nav height
        "nav-height-sm": "3.5rem",  // 56px — mobile nav height

        // ── Data/chart spacing ─────────────────────────────────────────────
        "chart-padding-x": "1.5rem",  // 24px — chart horizontal padding
        "chart-padding-y": "1.25rem", // 20px — chart vertical padding
        "metric-gap":      "1rem",    // 16px — between metric card internals
      },

      // ═══════════════════════════════════════════════════════════════════════
      // 4. BORDER RADIUS SYSTEM
      // ═══════════════════════════════════════════════════════════════════════

      borderRadius: {
        // Standard Tailwind values kept, semantic additions:
        "card":       "0.75rem",   // 12px — standard card, modal
        "card-lg":    "1rem",      // 16px — large card, factsheet panel
        "card-sm":    "0.5rem",    // 8px  — compact card, metric card
        "badge":      "0.25rem",   // 4px  — ETF badges, risk tags (sharp = institutional)
        "badge-pill": "9999px",    // Full pill — soft badges, tags
        "input":      "0.5rem",    // 8px  — form inputs
        "button":     "0.375rem",  // 6px  — all buttons
        "tooltip":    "0.5rem",    // 8px  — chart tooltips
        "icon-button":"0.5rem",    // 8px  — icon button containers
      },

      // ═══════════════════════════════════════════════════════════════════════
      // 5. SHADOW SYSTEM
      // ═══════════════════════════════════════════════════════════════════════
      // Shadows create elevation — the deeper the card, the larger the shadow
      // All shadows are dark-background optimized (dark blur, not gray)

      boxShadow: {
        // ── Card elevation system ──────────────────────────────────────────
        "card":         "0 1px 2px rgba(0,0,0,0.20), 0 4px 16px rgba(0,0,0,0.15)",
        "card-hover":   "0 8px 32px rgba(0,0,0,0.30), 0 0 0 1px rgba(201,169,110,0.10)",
        "card-active":  "0 2px 8px rgba(0,0,0,0.25)",
        "card-lg":      "0 4px 24px rgba(0,0,0,0.25), 0 1px 4px rgba(0,0,0,0.20)",
        "card-lg-hover":"0 12px 48px rgba(0,0,0,0.40), 0 0 0 1px rgba(201,169,110,0.12)",

        // ── Gold glow — focus rings and active states ──────────────────────
        "gold-glow-sm": "0 0 0 2px rgba(201,169,110,0.15)",
        "gold-glow":    "0 0 0 3px rgba(201,169,110,0.20)",
        "gold-glow-lg": "0 0 0 4px rgba(201,169,110,0.25)",

        // ── Button shadows ─────────────────────────────────────────────────
        "btn-gold":       "0 4px 16px rgba(201,169,110,0.25), 0 1px 4px rgba(0,0,0,0.20)",
        "btn-gold-hover": "0 8px 24px rgba(201,169,110,0.35), 0 2px 8px rgba(0,0,0,0.30)",

        // ── Overlay / modal ────────────────────────────────────────────────
        "modal":      "0 24px 64px rgba(0,0,0,0.55), 0 8px 24px rgba(0,0,0,0.35)",
        "dropdown":   "0 8px 32px rgba(0,0,0,0.45), 0 2px 8px rgba(0,0,0,0.30)",

        // ── Chart tooltip ──────────────────────────────────────────────────
        "tooltip":    "0 8px 24px rgba(0,0,0,0.45), 0 1px 4px rgba(0,0,0,0.30)",

        // ── Navigation ─────────────────────────────────────────────────────
        "nav":        "0 1px 0 rgba(255,255,255,0.04), 0 4px 24px rgba(0,0,0,0.20)",

        // ── Input focus ────────────────────────────────────────────────────
        "input-focus":"0 0 0 3px rgba(201,169,110,0.15), 0 1px 2px rgba(0,0,0,0.20)",
        "input-error":"0 0 0 3px rgba(224,82,82,0.15),  0 1px 2px rgba(0,0,0,0.20)",

        // Remove shadow
        "none":       "none",
      },

      // ═══════════════════════════════════════════════════════════════════════
      // 6. ANIMATION SYSTEM
      // ═══════════════════════════════════════════════════════════════════════

      // ─── Easing Curves ────────────────────────────────────────────────────
      transitionTimingFunction: {
        // Standard — most general UI transitions
        "standard":  "cubic-bezier(0.4, 0, 0.2, 1)",
        // Decel — elements entering the screen (fast start, soft landing)
        "decel":     "cubic-bezier(0, 0, 0.2, 1)",
        // Accel — elements leaving the screen (slow start, fast exit)
        "accel":     "cubic-bezier(0.4, 0, 1, 1)",
        // Spring — physical elements (cards, modals — slight overshoot)
        "spring":    "cubic-bezier(0.34, 1.56, 0.64, 1)",
        // Precision — data animations, number counters
        "precision": "cubic-bezier(0.25, 0.1, 0.25, 1)",
        // Reveal — SVG path draws, chart line animations
        "reveal":    "cubic-bezier(0.16, 1, 0.3, 1)",
        // Smooth — subtle hover states
        "smooth":    "cubic-bezier(0.4, 0, 0.6, 1)",
      },

      // ─── Duration Scale ───────────────────────────────────────────────────
      transitionDuration: {
        "0":    "0ms",
        "80":   "80ms",    // Instant — state changes (checkbox, toggle)
        "150":  "150ms",   // Micro — hover backgrounds, icon changes
        "200":  "200ms",   // Short — button interactions, color changes
        "280":  "280ms",   // Medium — component entries, tab switches
        "350":  "350ms",   // Standard — scroll reveals, card entries
        "500":  "500ms",   // Long — chart bars, complex transitions
        "800":  "800ms",   // Extended — period switches, strategy tabs
        "1200": "1200ms",  // Signature — number counters, chart line draws
        "1600": "1600ms",  // Cinematic — hero chart draw, long paths
        "2000": "2000ms",  // Cinematic max — page-level animations
      },

      // ─── Keyframe Animations ──────────────────────────────────────────────
      keyframes: {
        // ── Scroll reveal animations ────────────────────────────────────────
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)"    },
        },
        "fade-up-sm": {
          "0%":   { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)"    },
        },
        "fade-down": {
          "0%":   { opacity: "0", transform: "translateY(-16px)" },
          "100%": { opacity: "1", transform: "translateY(0)"     },
        },
        "fade-in": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-in-slow": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-in": {
          "0%":   { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)"    },
        },
        "slide-in-left": {
          "0%":   { opacity: "0", transform: "translateX(-40px)" },
          "100%": { opacity: "1", transform: "translateX(0)"     },
        },
        "slide-in-right": {
          "0%":   { opacity: "0", transform: "translateX(40px)" },
          "100%": { opacity: "1", transform: "translateX(0)"    },
        },

        // ── Navigation ──────────────────────────────────────────────────────
        "slide-down-nav": {
          "0%":   { transform: "translateY(-100%)", opacity: "0" },
          "100%": { transform: "translateY(0)",     opacity: "1" },
        },
        "slide-in-drawer": {
          "0%":   { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)"    },
        },
        "slide-out-drawer": {
          "0%":   { transform: "translateX(0)"    },
          "100%": { transform: "translateX(100%)" },
        },

        // ── Chart animations ─────────────────────────────────────────────────
        "bar-rise": {
          "0%":   { transform: "scaleY(0)", "transform-origin": "bottom" },
          "100%": { transform: "scaleY(1)", "transform-origin": "bottom" },
        },
        "area-fade-in": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },

        // ── Gold CTA pulse ───────────────────────────────────────────────────
        "gold-pulse": {
          "0%, 100%": { "box-shadow": "0 0 0 4px rgba(201,169,110,0.15)" },
          "50%":       { "box-shadow": "0 0 0 10px rgba(201,169,110,0.30)" },
        },

        // ── Number counter ───────────────────────────────────────────────────
        "number-enter": {
          "0%":   { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)"   },
        },

        // ── Scroll hint indicator ─────────────────────────────────────────────
        "scroll-hint": {
          "0%, 100%": { opacity: "0.3", transform: "translateY(0)"   },
          "50%":       { opacity: "1",   transform: "translateY(6px)" },
        },

        // ── Border draw (SVG/pseudo-element line reveals) ─────────────────────
        "draw-x": {
          "0%":   { transform: "scaleX(0)", "transform-origin": "left" },
          "100%": { transform: "scaleX(1)", "transform-origin": "left" },
        },
        "draw-x-center": {
          "0%":   { transform: "scaleX(0)", "transform-origin": "center" },
          "100%": { transform: "scaleX(1)", "transform-origin": "center" },
        },

        // ── Shimmer (loading skeleton) ────────────────────────────────────────
        "shimmer": {
          "0%":   { "background-position": "-200% 0" },
          "100%": { "background-position": "200% 0"  },
        },

        // ── Dots (loading state for data panels) ─────────────────────────────
        "dot-pulse": {
          "0%, 100%": { opacity: "0.3", transform: "scale(0.8)" },
          "50%":       { opacity: "1",   transform: "scale(1)"   },
        },
      },

      // ─── Named Animations (animation utilities) ───────────────────────────
      animation: {
        // Scroll reveals
        "fade-up":         "fade-up 350ms cubic-bezier(0, 0, 0.2, 1) both",
        "fade-up-sm":      "fade-up-sm 280ms cubic-bezier(0, 0, 0.2, 1) both",
        "fade-down":       "fade-down 280ms cubic-bezier(0, 0, 0.2, 1) both",
        "fade-in":         "fade-in 280ms cubic-bezier(0.4, 0, 0.2, 1) both",
        "fade-in-slow":    "fade-in-slow 600ms cubic-bezier(0.4, 0, 0.2, 1) both",
        "scale-in":        "scale-in 280ms cubic-bezier(0.34, 1.56, 0.64, 1) both",
        "slide-in-left":   "slide-in-left 350ms cubic-bezier(0, 0, 0.2, 1) both",
        "slide-in-right":  "slide-in-right 350ms cubic-bezier(0, 0, 0.2, 1) both",

        // Navigation
        "slide-down-nav":   "slide-down-nav 300ms cubic-bezier(0, 0, 0.2, 1) both",
        "slide-in-drawer":  "slide-in-drawer 320ms cubic-bezier(0, 0, 0.2, 1) both",
        "slide-out-drawer": "slide-out-drawer 250ms cubic-bezier(0.4, 0, 1, 1) both",

        // Charts
        "bar-rise":         "bar-rise 500ms cubic-bezier(0.34, 1.56, 0.64, 1) both",
        "area-fade-in":     "area-fade-in 400ms cubic-bezier(0.4, 0, 0.2, 1) both",

        // CTA
        "gold-pulse":       "gold-pulse 2.5s ease-in-out infinite",

        // Counter
        "number-enter":     "number-enter 200ms cubic-bezier(0, 0, 0.2, 1) both",

        // UI chrome
        "scroll-hint":      "scroll-hint 2s ease-in-out infinite",
        "draw-x":           "draw-x 500ms cubic-bezier(0.16, 1, 0.3, 1) both",
        "draw-x-center":    "draw-x-center 600ms cubic-bezier(0.16, 1, 0.3, 1) both",

        // Loading
        "shimmer":          "shimmer 1.5s linear infinite",
        "dot-pulse":        "dot-pulse 1.2s ease-in-out infinite",

        // Off (for prefers-reduced-motion overrides via JS)
        "none":             "none",
      },

      // ═══════════════════════════════════════════════════════════════════════
      // 7. LAYOUT TOKENS
      // ═══════════════════════════════════════════════════════════════════════

      maxWidth: {
        // Content containers
        "content-xs":  "480px",    // Mobile modals, narrow forms
        "content-sm":  "640px",    // Editorial text columns (thesis, methodology)
        "content-md":  "768px",    // Standard article width
        "content-lg":  "1024px",   // Product comparisons, wide cards
        "content-xl":  "1280px",   // Standard page content (DEFAULT)
        "content-2xl": "1440px",   // Full-bleed sections, data-dense pages
        "content-3xl": "1600px",   // Ultra-wide, max data density

        // Component-specific
        "hero-text":   "680px",    // Hero headline + subheadline column width
        "card-sm":     "360px",    // Small standalone cards
        "card-md":     "480px",    // Medium cards
        "cta-text":    "520px",    // CTA section supporting copy
        "tooltip":     "280px",    // Chart tooltips
        "dropdown":    "320px",    // Dropdown menus
        "modal-sm":    "480px",    // Small modals
        "modal-md":    "640px",    // Standard modals
        "modal-lg":    "800px",    // Large modals / factsheet panels
      },

      // ─── Z-Index Scale ────────────────────────────────────────────────────
      zIndex: {
        "base":       "0",
        "raised":     "10",
        "dropdown":   "100",
        "sticky":     "200",    // Factsheet sticky header
        "nav":        "300",    // Main navigation
        "drawer":     "400",    // Mobile drawer overlay
        "modal":      "500",    // Modal dialogs
        "tooltip":    "600",    // Chart tooltips, hover tooltips
        "toast":      "700",    // Notification toasts
      },

      // ─── Grid column helpers ──────────────────────────────────────────────
      gridTemplateColumns: {
        // Factsheet two-panel layout
        "factsheet":      "7fr 5fr",
        "factsheet-rev":  "5fr 7fr",
        // Metric grids
        "metrics-3":      "repeat(3, 1fr)",
        "metrics-4":      "repeat(4, 1fr)",
        "metrics-2":      "repeat(2, 1fr)",
        // Product cards
        "strategies":     "repeat(3, 1fr)",
        // Holdings table columns
        "holdings":       "auto 1fr auto auto auto",
      },

      // ═══════════════════════════════════════════════════════════════════════
      // 8. BACKDROP FILTER (for glass nav)
      // ═══════════════════════════════════════════════════════════════════════
      backdropBlur: {
        "nav": "16px",
      },
      backdropSaturate: {
        "nav": "180%",
      },
    },
  },

  plugins: [
    // Custom plugin for design-system utility classes
    // These cannot be expressed as standard Tailwind utilities
    function ({ addUtilities, theme }: { addUtilities: Function; theme: Function }) {
      addUtilities({

        // ── Font data utility ─────────────────────────────────────────────
        // Applies JetBrains Mono with tabular figures — use on ALL data
        ".font-data": {
          fontFamily:            theme("fontFamily.data"),
          fontFeatureSettings:   "'tnum' 1, 'zero' 1",
          fontVariantNumeric:    "tabular-nums",
        },

        // ── Section label ─────────────────────────────────────────────────
        // Used everywhere: "PERFORMANCE", "HOLDINGS", "INVESTMENT THESIS"
        ".section-label": {
          fontFamily:    theme("fontFamily.body"),
          fontSize:      "0.8125rem",
          fontWeight:    "600",
          lineHeight:    "1.4",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color:         theme("colors.gold.600"),
        },

        // ── Section label muted (for sub-labels) ─────────────────────────
        ".section-label-muted": {
          fontFamily:    theme("fontFamily.body"),
          fontSize:      "0.6875rem",
          fontWeight:    "600",
          lineHeight:    "1.4",
          letterSpacing: "0.10em",
          textTransform: "uppercase",
          color:         theme("colors.text-tertiary"),
        },

        // ── Card base ─────────────────────────────────────────────────────
        ".card-base": {
          backgroundColor: theme("colors.surface"),
          border:          "1px solid rgba(255,255,255,0.06)",
          borderRadius:    theme("borderRadius.card"),
          boxShadow:       theme("boxShadow.card"),
          backgroundImage: "linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
        },

        // ── Card hover — add alongside card-base for interactive cards ────
        ".card-hover": {
          transition:      "all 280ms cubic-bezier(0.4, 0, 0.2, 1)",
        },
        ".card-hover:hover": {
          boxShadow:    theme("boxShadow.card-hover"),
          transform:    "translateY(-2px)",
          borderColor:  "rgba(201,169,110,0.20)",
        },

        // ── Metric card ───────────────────────────────────────────────────
        ".metric-card": {
          backgroundColor: theme("colors.surface"),
          border:          "1px solid rgba(255,255,255,0.06)",
          borderRadius:    theme("borderRadius.card-sm"),
          padding:         "1.25rem 1.5rem",
        },

        // ── Glass nav ────────────────────────────────────────────────────
        ".glass-nav": {
          backgroundColor:   "rgba(8, 14, 28, 0.88)",
          backdropFilter:    "blur(16px) saturate(180%)",
          WebkitBackdropFilter: "blur(16px) saturate(180%)",
          borderBottom:      "1px solid rgba(255,255,255,0.06)",
          boxShadow:         theme("boxShadow.nav"),
        },

        // ── Gradient backgrounds (cannot use in tailwind config) ──────────
        ".gradient-hero": {
          backgroundImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #162236 0%, #080E1C 70%)",
        },
        ".gradient-section-alt": {
          backgroundImage: "linear-gradient(180deg, #080E1C 0%, #0A1220 40%, #080E1C 100%)",
        },
        ".gradient-gold": {
          backgroundImage: "linear-gradient(135deg, #E8CC8C 0%, #C9A96E 40%, #A07840 100%)",
        },
        ".gradient-card": {
          backgroundImage: "linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
        },
        ".gradient-gain-area": {
          backgroundImage: "linear-gradient(180deg, rgba(52,196,124,0.25) 0%, rgba(52,196,124,0) 100%)",
        },
        ".gradient-loss-area": {
          backgroundImage: "linear-gradient(180deg, rgba(224,82,82,0.25) 0%, rgba(224,82,82,0) 100%)",
        },
        ".gradient-gold-text": {
          backgroundImage: "linear-gradient(135deg, #E8CC8C 0%, #C9A96E 40%, #A07840 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor:  "transparent",
          backgroundClip:       "text",
        },
        ".gradient-mesh": {
          backgroundImage: [
            "radial-gradient(at 20% 20%, rgba(201,169,110,0.08) 0%, transparent 50%)",
            "radial-gradient(at 80% 80%, rgba(74,143,212,0.06) 0%, transparent 50%)",
            "radial-gradient(at 50% 50%, rgba(8,14,28,1) 0%, transparent 80%)",
          ].join(", "),
        },

        // ── Loading shimmer ───────────────────────────────────────────────
        ".loading-shimmer": {
          backgroundImage:  "linear-gradient(90deg, rgba(255,255,255,0.03) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.03) 75%)",
          backgroundSize:   "200% 100%",
          animation:        "shimmer 1.5s linear infinite",
        },

        // ── Scrollbar styling ─────────────────────────────────────────────
        ".scrollbar-thin": {
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(201,169,110,0.3) transparent",
        },
        ".scrollbar-thin::-webkit-scrollbar": {
          width:  "4px",
          height: "4px",
        },
        ".scrollbar-thin::-webkit-scrollbar-track": {
          background:   "transparent",
        },
        ".scrollbar-thin::-webkit-scrollbar-thumb": {
          backgroundColor: "rgba(201,169,110,0.3)",
          borderRadius:    "2px",
        },
        ".scrollbar-thin::-webkit-scrollbar-thumb:hover": {
          backgroundColor: "rgba(201,169,110,0.5)",
        },

        // ── Focus ring (accessibility) ─────────────────────────────────────
        ".focus-ring": {
          outline:       "none",
          boxShadow:     theme("boxShadow.gold-glow"),
          borderColor:   theme("colors.gold.600"),
        },
        ".focus-ring:focus-visible": {
          outline:       "none",
          boxShadow:     theme("boxShadow.gold-glow"),
          borderColor:   theme("colors.gold.600"),
        },

        // ── Selection color ────────────────────────────────────────────────
        "::selection": {
          backgroundColor: "rgba(201,169,110,0.25)",
          color:           theme("colors.text-primary"),
        },
      });
    },
  ],
};

export default config;
