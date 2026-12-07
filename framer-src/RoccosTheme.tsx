import * as React from "react"

/**
 * Rocco's Pizza: shared theme (Dec 7, 2026)
 *
 * One place for the colors, fonts and asset paths every Rocco's component uses.
 * Import it instead of pasting the same values into each component:
 *
 *   import { C, F, ASSETS, useRoccosFonts } from "./RoccosTheme.tsx"
 *
 * Colors match the in-store TV boards (boards/v2c/menu.html), so the site and
 * the TVs look like the same restaurant.
 *
 * Fonts are self-hosted in BCooney2026/roccos-assets/web/fonts (no Google Fonts).
 *   Oswald 600/700            big uppercase headlines
 *   Barlow Semi Condensed 600 small gold labels
 *   Barlow 400/500            body text
 *   Playfair Display italic   one-word accent only, never a whole headline
 */

export const ASSETS = "https://bcooney2026.github.io/roccos-assets/"

export const C = {
    bg: "#171411",
    surface: "#25201c",
    tomato: "#d1402f",
    tomatoHot: "#e4513b",
    gold: "#d8ab69",
    price: "#f6cd86",
    ivory: "#fffaf3",
    ivory2: "#d8c8b5",
    goldLine: "rgba(216,171,105,.55)",
    hairline: "rgba(255,250,243,.14)",
}

export const F = {
    display: '"Oswald", "Arial Narrow", Impact, sans-serif',
    label: '"Barlow Semi Condensed", "Arial Narrow", sans-serif',
    body: '"Barlow", system-ui, -apple-system, "Segoe UI", sans-serif',
    accent: '"Playfair Display", Georgia, "Times New Roman", serif',
}

// Small corners everywhere. The old site used 16px+ glass cards.
export const RADIUS = 3

export const PHONE = "610-935-2202"
export const ORDER_URL = "https://roccospizzarestaurantmenu.com/"

const FONT_CSS = ASSETS + "web/fonts/fonts.css"
const FONT_LINK_ID = "roccos-fonts"

/** Adds the font stylesheet to the page once, no matter how many components ask. */
export function useRoccosFonts() {
    React.useEffect(() => {
        if (typeof document === "undefined") return
        if (document.getElementById(FONT_LINK_ID)) return
        const link = document.createElement("link")
        link.id = FONT_LINK_ID
        link.rel = "stylesheet"
        link.href = FONT_CSS
        document.head.appendChild(link)
    }, [])
}

/** "610-935-2202" -> "+16109352202" for tel: links. */
export function telHref(phone: string) {
    const digits = String(phone || PHONE).replace(/\D/g, "")
    return "tel:+" + (digits.length === 10 ? "1" + digits : digits)
}
