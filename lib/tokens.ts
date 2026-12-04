export interface ColorTokenSpec {
  token: string;
  tailwindClass: string;
  darkHex: string;
  lightHex: string;
  use: string;
}

export const COLOR_TOKENS: ColorTokenSpec[] = [
  {
    token: "--bg",
    tailwindClass: "bg-bg / text-bg",
    darkHex: "#0C0B09",
    lightHex: "#FAF7F0",
    use: "Page background (warm obsidian / ivory paper)",
  },
  {
    token: "--surface",
    tailwindClass: "bg-surface / text-surface",
    darkHex: "#141210",
    lightHex: "#FFFDF9",
    use: "Cards, panels",
  },
  {
    token: "--surface-2",
    tailwindClass: "bg-surface-2 / text-surface-2",
    darkHex: "#1C1915",
    lightHex: "#F2EDE1",
    use: "Raised or hover surfaces",
  },
  {
    token: "--border",
    tailwindClass: "border-border / bg-border",
    darkHex: "#2E2A23",
    lightHex: "#E3DBC9",
    use: "Dividers, outlines",
  },
  {
    token: "--text",
    tailwindClass: "text-text / bg-text",
    darkHex: "#F5EFE3",
    lightHex: "#1A1510",
    use: "Primary text (warm ivory / deep ink)",
  },
  {
    token: "--text-muted",
    tailwindClass: "text-text-muted",
    darkHex: "#A59D8D",
    lightHex: "#6B6355",
    use: "Secondary text",
  },
  {
    token: "--primary",
    tailwindClass: "bg-primary / text-primary",
    darkHex: "#D6AE5E",
    lightHex: "#94651A",
    use: "Aged gold / bronze buttons, links, key accents",
  },
  {
    token: "--primary-hover",
    tailwindClass: "bg-primary-hover / text-primary-hover",
    darkHex: "#EBCB8A",
    lightHex: "#7A5213",
    use: "Hover state",
  },
  {
    token: "--gold",
    tailwindClass: "bg-gold / text-gold",
    darkHex: "#F2D7A4",
    lightHex: "#C9972F",
    use: "Champagne metallic highlights (max 1 to 2 per screen)",
  },
  {
    token: "--accent",
    tailwindClass: "bg-accent / text-accent",
    darkHex: "#B4414F",
    lightHex: "#7A1F33",
    use: "Claret secondary accent",
  },
  {
    token: "--success",
    tailwindClass: "bg-success / text-success",
    darkHex: "#86C77A",
    lightHex: "#2F6B3A",
    use: "Success states",
  },
  {
    token: "--danger",
    tailwindClass: "bg-danger / text-danger",
    darkHex: "#F28B82",
    lightHex: "#B3261E",
    use: "Errors",
  },
];

export const TYPOGRAPHY_SCALE = [
  {
    name: "H1 Heading",
    className: "text-h1",
    font: "Sora SemiBold (600)",
    desktop: "64px / 68px",
    mobile: "40px / 44px",
    tracking: "-0.02em",
    sample: "Building What's Next.",
  },
  {
    name: "H2 Heading",
    className: "text-h2",
    font: "Sora SemiBold (600)",
    desktop: "44px / 50px",
    mobile: "30px / 36px",
    tracking: "-0.02em",
    sample: "Websites, software and AI automation.",
  },
  {
    name: "H3 Heading",
    className: "text-h3",
    font: "Sora SemiBold (600)",
    desktop: "28px / 36px",
    mobile: "22px / 30px",
    tracking: "-0.02em",
    sample: "Engineered for growing Indian businesses.",
  },
  {
    name: "Body Copy",
    className: "text-body",
    font: "Inter Regular (400)",
    desktop: "17px / 28px",
    mobile: "17px / 28px",
    tracking: "0em",
    sample:
      "We design websites, automate operations and build custom software for businesses that want to grow without a technical team.",
  },
  {
    name: "Small / UI",
    className: "text-small",
    font: "Inter Regular (400)",
    desktop: "14px / 22px",
    mobile: "14px / 22px",
    tracking: "0em",
    sample: "Digital solutions for growing businesses, response within 1 business day",
  },
  {
    name: "Code & Numbers",
    className: "font-mono text-small",
    font: "JetBrains Mono Regular (400)",
    desktop: "14px / 22px",
    mobile: "14px / 22px",
    tracking: "0em",
    sample: "₹24,999 | 99.9% uptime | POST /api/contact 200 OK (42ms)",
  },
];

export const SPACING_TOKENS = [
  { name: "--space-1", px: "8px", rem: "0.5rem", usage: "Base 8px grid unit, tight icon gaps" },
  { name: "--space-2", px: "16px", rem: "1rem", usage: "Control padding, compact stack gap" },
  { name: "--space-3", px: "24px", rem: "1.5rem", usage: "Card internal padding, grid gap" },
  { name: "--space-4", px: "32px", rem: "2rem", usage: "Panel padding, subsection separation" },
  { name: "--space-5", px: "40px", rem: "2.5rem", usage: "Medium layout gap" },
  { name: "--space-6", px: "48px", rem: "3rem", usage: "Header-to-content spacing" },
  { name: "--space-8", px: "64px", rem: "4rem", usage: "Large block separation" },
  { name: "--space-9", px: "72px", rem: "4.5rem", usage: "Section vertical padding (Mobile)" },
  { name: "--space-12", px: "96px", rem: "6rem", usage: "Hero / high-emphasis vertical rhythm" },
  { name: "--space-15", px: "120px", rem: "7.5rem", usage: "Section vertical padding (Desktop)" },
];

export const RADIUS_TOKENS = [
  {
    name: "--radius-card",
    tailwindClass: "rounded-card",
    value: "12px (0.75rem)",
    usage: "Cards, panels, modals, dropdown containers",
  },
  {
    name: "--radius-input",
    tailwindClass: "rounded-input",
    value: "12px (0.75rem)",
    usage: "Inputs, textareas, selects",
  },
  {
    name: "--radius-pill",
    tailwindClass: "rounded-pill",
    value: "999px",
    usage: "Primary buttons, badges, pills, toggle switches",
  },
];
