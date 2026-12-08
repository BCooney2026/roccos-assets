import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

/**
 * Rocco's Pizza: Hero Section
 * JERSEY SHORE AFTER DARK VERSION (Dec 7, 2026)
 *
 * Desktop (900px and up): copy on the left, framed panels on the right
 *   - wide top panel: slice-pull video (stock)
 *   - bottom left: pie in the deck oven video (stock)
 *   - bottom right: George's real Jersey Shore photo (Slice shoot)
 * Phone: full-bleed vertical slice-pull video behind the copy, dark gradient.
 *
 * Stock clips are an unpriced brand spot: never put item names or prices on them.
 * Videos: muted, looping, poster image first (fast first paint), only play while
 * on screen, never play for reduced-motion or data-saver visitors (poster only).
 *
 * Kept from the old hero: section id "top", nav buttons (Menu, Catering,
 * Reviews, Contact), Order Online link, logo control, phone control,
 * logo tap scrolls to top on the home page.
 * Removed: rotating turkey club photos, embers, parallax.
 *
 * Headline: "|" starts a new line, *word* becomes the gold italic accent.
 * Text controls were renamed (heroEyebrow, heroHeadline, heroSubheadline) on Dec 7 so the old
 * hero's saved text ("Artisan pizza...", "since 1990") stops overriding the new defaults.
 *
 * Theme values are inlined below for now (same as framer-src/RoccosTheme.tsx).
 * Homepage section IDs used by the nav: #reviews (RoccosReviews), #contact (RoccosFooter).
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */


/* ---- THEME (temporary copy of RoccosTheme.tsx; move out once that code file exists in Framer) ---- */
const ASSETS = "https://bcooney2026.github.io/roccos-assets/"

const C = {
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

const F = {
    display: '"Oswald", "Arial Narrow", Impact, sans-serif',
    label: '"Barlow Semi Condensed", "Arial Narrow", sans-serif',
    body: '"Barlow", system-ui, -apple-system, "Segoe UI", sans-serif',
    accent: '"Playfair Display", Georgia, "Times New Roman", serif',
}

// Small corners everywhere. The old site used 16px+ glass cards.
const RADIUS = 3

const PHONE = "610-935-2202"
const ORDER_URL = "https://roccospizzarestaurantmenu.com/"

const FONT_CSS = ASSETS + "web/fonts/fonts.css"
const FONT_LINK_ID = "roccos-fonts"

/** Adds the font stylesheet to the page once, no matter how many components ask. */
function useRoccosFonts() {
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
function telHref(phone: string) {
    const digits = String(phone || PHONE).replace(/\D/g, "")
    return "tel:+" + (digits.length === 10 ? "1" + digits : digits)
}
/* ---- END THEME ---- */

const MENU_URL = "/menu"
const CATERING_URL = "/catering"

const HERO = ASSETS + "web/hero/"
const JERSEY_SHORE_PHOTO = ASSETS + "menu/v2/section-specialty-pizza.webp"
const DEFAULT_LOGO =
    "https://framerusercontent.com/images/r89APyBCVRfktBf6smnZj6qI.png?width=1536&height=1024"

const DESKTOP_MQ = "(min-width: 900px)"
const PHONE_MQ = "(max-width: 899px)"

export default function RoccosHero(props) {
    const {
        logoImage,
        heroEyebrow,
        heroHeadline,
        heroSubheadline,
        phone,
        featureTitle,
        featureLabel,
    } = props

    useRoccosFonts()

    // Framer's canvas freezes CSS animations, which would leave the copy invisible
    // while editing. No entrance animation on the canvas, only on the real site.
    const onCanvas = RenderTarget.current() === RenderTarget.canvas

    const logoSrc = logoImage || DEFAULT_LOGO
    const phoneNumber = phone || PHONE

    function goToPath(path: string) {
        if (typeof window === "undefined") return
        window.location.assign(path)
    }

    function goToOrder() {
        if (typeof window === "undefined") return
        window.open(ORDER_URL, "_blank", "noopener,noreferrer")
    }

    // Logo tap: on the home page glide to the top instead of reloading.
    function goHome(event) {
        if (typeof window === "undefined") return
        const path = window.location.pathname.replace(/\/$/, "")
        if (path !== "") return
        event.preventDefault()
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    function scrollToSection(sectionId: string) {
        if (typeof window === "undefined") return
        const target = document.getElementById(sectionId)
        if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" })
            return
        }
        window.location.assign(`/#${sectionId}`)
    }

    return (
        <section id="top" className="rh-wrap">
            <style>{CSS}</style>
            <div className={onCanvas ? "rh rh-static" : "rh"}>

            {/* Phone only: full-bleed video behind everything */}
            <div className="rh-phonebg" aria-hidden="true">
                <HeroVideo
                    src={HERO + "hero-pull-phone-720.mp4"}
                    poster={HERO + "hero-pull-phone-720-poster.jpg"}
                    media={PHONE_MQ}
                    position="50% 40%"
                    eager
                />
                <div className="rh-phoneshade" />
            </div>

            <div className="rh-glow" aria-hidden="true" />

            <nav className="rh-nav" aria-label="Main navigation">
                <a
                    href="/"
                    onClick={goHome}
                    className="rh-brand"
                    aria-label="Rocco’s Pizza home page"
                >
                    <img src={logoSrc} alt="Rocco’s Pizza Phoenixville" />
                </a>

                <div className="rh-links">
                    <button type="button" onClick={() => goToPath(MENU_URL)}>
                        Menu
                    </button>
                    <button
                        type="button"
                        onClick={() => goToPath(CATERING_URL)}
                    >
                        Catering
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollToSection("reviews")}
                    >
                        Reviews
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollToSection("contact")}
                    >
                        Contact
                    </button>
                </div>

                <button
                    type="button"
                    className="rh-btn rh-btn-red rh-navorder"
                    onClick={goToOrder}
                >
                    Order Online
                </button>
            </nav>

            <div className="rh-grid">
                <div className="rh-copy">
                    <div className="rh-eyebrow rh-in" style={{ "--d": "60ms" } as any}>
                        <span className="rh-rule" />
                        {heroEyebrow}
                    </div>

                    <h1 className="rh-h1 rh-in" style={{ "--d": "160ms" } as any}>
                        <Headline text={heroHeadline} />
                    </h1>

                    <p className="rh-sub rh-in" style={{ "--d": "280ms" } as any}>
                        {heroSubheadline}
                    </p>

                    <div className="rh-ctas rh-in" style={{ "--d": "400ms" } as any}>
                        <button
                            type="button"
                            className="rh-btn rh-btn-red"
                            onClick={goToOrder}
                        >
                            Order Online
                        </button>
                        <button
                            type="button"
                            className="rh-btn rh-btn-line"
                            onClick={() => goToPath(MENU_URL)}
                        >
                            View Menu
                        </button>
                    </div>

                    <div className="rh-small rh-in" style={{ "--d": "500ms" } as any}>
                        <a href={telHref(phoneNumber)} className="rh-call">
                            Call {phoneNumber}
                        </a>
                        <span className="rh-dot">/</span>
                        <button
                            type="button"
                            onClick={() => goToPath(CATERING_URL)}
                        >
                            Catering
                        </button>
                        <span className="rh-dot">/</span>
                        <span>Pickup &amp; Delivery</span>
                    </div>
                </div>

                {/* Desktop only: framed panels */}
                <div className="rh-panels" aria-hidden="true">
                    <div className="rh-panel rh-panel-main">
                        <div className="rh-media">
                            <HeroVideo
                                src={HERO + "hero-pull-1280.mp4"}
                                poster={HERO + "hero-pull-poster.jpg"}
                                media={DESKTOP_MQ}
                                position="50% 62%"
                                eager
                            />
                        </div>
                    </div>

                    <div className="rh-panel rh-panel-top">
                        <div className="rh-media">
                            <HeroVideo
                                src={HERO + "hero-oven-1280.mp4"}
                                poster={HERO + "hero-oven-poster.jpg"}
                                media={DESKTOP_MQ}
                                position="50% 55%"
                            />
                        </div>
                    </div>

                    <div className="rh-panel rh-panel-bottom">
                        <div className="rh-media">
                            <img
                                src={JERSEY_SHORE_PHOTO}
                                alt=""
                                loading="lazy"
                                className="rh-fill"
                                style={{ objectPosition: "50% 55%" }}
                            />
                            <div className="rh-caption">
                                <span className="rh-caption-label">
                                    {featureLabel}
                                </span>
                                <span className="rh-caption-title">
                                    {featureTitle}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </section>
    )
}

/* "The pie|your *town*|grew up on." -> three lines, "town" in the accent font. */
function Headline({ text }) {
    const lines = String(text || "").split("|")
    return (
        <>
            {lines.map((line, i) => (
                <span key={i} className="rh-line">
                    {line.split(/(\*[^*]+\*)/).map((part, j) =>
                        part.startsWith("*") && part.endsWith("*") ? (
                            <em key={j} className="rh-accent">
                                {part.slice(1, -1)}
                            </em>
                        ) : (
                            <React.Fragment key={j}>{part}</React.Fragment>
                        )
                    )}
                </span>
            ))}
        </>
    )
}

/*
 * Poster first, video only when it makes sense:
 * - the media query matches (desktop clips on desktop, phone clip on phones)
 * - no reduced motion, no data saver
 * - plays while on screen, pauses when scrolled away
 */
function HeroVideo({ src, poster, media, position = "50% 50%", eager = false }) {
    // The Framer canvas doesn't paint video: show the still frame while editing.
    const onCanvas = RenderTarget.current() === RenderTarget.canvas
    const ref = React.useRef<HTMLVideoElement>(null)
    const [useVideo, setUseVideo] = React.useState(false)

    React.useEffect(() => {
        if (typeof window === "undefined") return
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
        const fits = window.matchMedia(media)
        const conn = (navigator as any).connection
        const saveData = !!(conn && conn.saveData)

        const update = () =>
            setUseVideo(!onCanvas && fits.matches && !reduce.matches && !saveData)
        update()

        fits.addEventListener?.("change", update)
        reduce.addEventListener?.("change", update)
        return () => {
            fits.removeEventListener?.("change", update)
            reduce.removeEventListener?.("change", update)
        }
    }, [media, onCanvas])

    React.useEffect(() => {
        const video = ref.current
        if (!useVideo || !video) return
        video.muted = true

        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    const p = video.play()
                    if (p && p.catch) p.catch(() => {})
                } else {
                    video.pause()
                }
            },
            { threshold: 0.15 }
        )
        io.observe(video)
        return () => io.disconnect()
    }, [useVideo])

    const style = { objectPosition: position } as React.CSSProperties

    if (!useVideo) {
        return (
            <img
                src={poster}
                alt=""
                className="rh-fill"
                style={style}
                loading={eager ? "eager" : "lazy"}
            />
        )
    }

    return (
        <video
            ref={ref}
            className="rh-fill"
            style={style}
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            preload={eager ? "auto" : "metadata"}
        />
    )
}

const CSS = `
.rh-wrap { container: rh / inline-size; width: 100%; display: block; }
.rh {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    width: 100%;
    min-height: clamp(640px, 100svh, 940px);
    display: flex;
    flex-direction: column;
    background: ${C.bg};
    color: ${C.ivory};
    font-family: ${F.body};
    -webkit-font-smoothing: antialiased;
}
.rh *, .rh *::before, .rh *::after { box-sizing: border-box; }
.rh button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.rh a { color: inherit; text-decoration: none; -webkit-tap-highlight-color: transparent; }
.rh-fill { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }

.rh-glow {
    position: absolute; inset: 0; z-index: -1; pointer-events: none;
    background:
        radial-gradient(60% 70% at 78% 55%, rgba(209,64,47,.20), transparent 70%),
        radial-gradient(40% 50% at 10% 100%, rgba(216,171,105,.08), transparent 70%);
}

/* NAV */
.rh-nav {
    position: relative; z-index: 3;
    width: 100%; max-width: 1320px; margin: 0 auto;
    padding: 18px 40px;
    display: flex; align-items: center; gap: 28px;
    border-bottom: 1px solid ${C.hairline};
}
.rh-brand { display: block; flex: none; }
.rh-brand img { display: block; height: 76px; width: auto; margin: -10px -24px -10px -26px; }
.rh-links { display: flex; gap: 6px; margin-left: auto; }
.rh-links button {
    position: relative;
    font-family: ${F.display}; font-weight: 500; font-size: 16px;
    text-transform: uppercase; letter-spacing: .1em;
    color: ${C.ivory2}; padding: 10px 14px;
    transition: color .2s ease;
}
.rh-links button::after {
    content: ""; position: absolute; left: 14px; right: 14px; bottom: 4px; height: 2px;
    background: ${C.tomato}; transform: scaleX(0); transition: transform .2s ease;
}
.rh-links button:hover { color: ${C.ivory}; }
.rh-links button:hover::after { transform: scaleX(1); }

/* BUTTONS */
.rh-btn {
    display: inline-flex; align-items: center; justify-content: center;
    min-height: 54px; padding: 0 30px;
    border-radius: ${RADIUS}px;
    font-family: ${F.display} !important; font-weight: 600 !important; font-size: 17px !important;
    text-transform: uppercase; letter-spacing: .09em;
    transition: transform .18s ease, background .18s ease, box-shadow .18s ease, border-color .18s ease;
}
.rh-btn:hover { transform: translateY(-2px); }
.rh-btn-red { background: ${C.tomato} !important; color: #fff !important; box-shadow: 0 14px 34px rgba(209,64,47,.35); }
.rh-btn-red:hover { background: ${C.tomatoHot} !important; box-shadow: 0 18px 40px rgba(209,64,47,.5); }
.rh-btn-line { border: 1px solid rgba(255,250,243,.45) !important; color: ${C.ivory} !important; }
.rh-btn-line:hover { border-color: ${C.gold} !important; color: ${C.price} !important; }
.rh-navorder { min-height: 44px; padding: 0 20px; font-size: 15px !important; }

/* LAYOUT */
.rh-grid {
    position: relative; z-index: 2; flex: 1;
    width: 100%; max-width: 1320px; margin: 0 auto;
    padding: 36px 40px 64px;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
    gap: 64px; align-items: center;
}

/* COPY */
.rh-eyebrow {
    display: flex; align-items: center; gap: 14px;
    font-family: ${F.label}; font-weight: 600; font-size: 14px;
    text-transform: uppercase; letter-spacing: .24em; color: ${C.gold};
}
.rh-rule { width: 38px; height: 1px; background: ${C.gold}; flex: none; }
.rh-h1 {
    margin: 20px 0 22px;
    font-family: ${F.display}; font-weight: 700;
    font-size: clamp(54px, 6.4cqw, 96px); line-height: .94;
    letter-spacing: -.005em; text-transform: uppercase; color: ${C.ivory};
}
.rh-line { display: block; }
.rh-accent {
    font-family: ${F.accent}; font-style: italic; font-weight: 900;
    text-transform: none; letter-spacing: 0; color: ${C.price};
    font-size: 1.04em; line-height: 0; padding-right: .04em;
}
.rh-sub {
    margin: 0; max-width: 31em;
    font-size: 19px; line-height: 1.55; font-weight: 400; color: ${C.ivory2};
}
.rh-ctas { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 32px; }
.rh-small {
    display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin-top: 24px;
    font-family: ${F.label}; font-weight: 600; font-size: 14px;
    text-transform: uppercase; letter-spacing: .16em; color: ${C.ivory2};
}
.rh-small button { text-transform: uppercase; letter-spacing: .16em; }
.rh-small button:hover, .rh-call:hover { color: ${C.ivory}; }
.rh-call { color: ${C.price}; }
.rh-dot { color: ${C.gold}; opacity: .6; }

/* PANELS (desktop) */
.rh-panels {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1.45fr 1fr;
    gap: 16px;
    height: clamp(440px, 64svh, 620px);
}
.rh-panel { position: relative; min-height: 0; }
.rh-panel-main { grid-column: 1 / span 2; }
.rh-panel-main::before {
    content: ""; position: absolute; inset: 18px -18px -18px 18px;
    border: 1px solid ${C.goldLine}; border-radius: ${RADIUS}px; pointer-events: none;
}
.rh-media {
    position: absolute; inset: 0; overflow: hidden;
    border-radius: ${RADIUS}px; background: ${C.surface};
    box-shadow: 0 30px 60px rgba(0,0,0,.45);
}
.rh-media .rh-fill { transition: transform 900ms cubic-bezier(.2,.7,.2,1); }
.rh-panel:hover .rh-fill { transform: scale(1.04); }
.rh-panel-top .rh-media { border-bottom: 3px solid ${C.tomato}; }
.rh-caption {
    position: absolute; left: 0; right: 0; bottom: 0; padding: 40px 18px 16px;
    display: flex; flex-direction: column; gap: 2px;
    background: linear-gradient(to top, rgba(23,20,17,.92), rgba(23,20,17,0));
}
.rh-caption-label {
    font-family: ${F.label}; font-weight: 600; font-size: 12px;
    text-transform: uppercase; letter-spacing: .22em; color: ${C.gold};
}
.rh-caption-title {
    font-family: ${F.display}; font-weight: 600; font-size: 24px;
    text-transform: uppercase; letter-spacing: .04em; color: ${C.ivory};
}

/* Phone background (hidden on desktop) */
.rh-phonebg { display: none; }

/* ENTRANCE */
@keyframes rhUp { from { opacity: 0; transform: translate3d(0, 18px, 0); } to { opacity: 1; transform: none; } }
.rh-in { animation: rhUp 800ms cubic-bezier(.2,.7,.2,1) both; animation-delay: var(--d, 0ms); }
.rh-static .rh-in { animation: none; }

/* Short laptops */
@media (max-height: 820px) { @container rh (min-width: 900px) {
    .rh-grid { padding-top: 24px; padding-bottom: 40px; }
    .rh-h1 { font-size: clamp(50px, 5.6cqw, 84px); margin: 14px 0 16px; }
    .rh-sub { font-size: 17.5px; }
    .rh-ctas { margin-top: 24px; }
} }

/* PHONE (by the component's own width, so the Framer canvas Phone frame matches the live site) */
@container rh (max-width: 899px) {
    .rh { min-height: clamp(640px, 100svh, 900px); }
    .rh-phonebg { display: block; position: absolute; inset: 0; z-index: 0; }
    .rh-phoneshade {
        position: absolute; inset: 0;
        background: linear-gradient(to bottom,
            rgba(23,20,17,.70) 0%, rgba(23,20,17,.20) 22%, rgba(23,20,17,.35) 42%,
            rgba(23,20,17,.86) 64%, ${C.bg} 100%);
    }
    .rh-glow { display: none; }
    .rh-panels { display: none; }

    .rh-nav { flex-wrap: wrap; gap: 8px 12px; padding: 12px 16px 6px; border-bottom: 0; }
    .rh-brand img { height: 62px; margin: -8px -20px -8px -22px; }
    .rh-navorder { margin-left: auto; min-height: 40px; padding: 0 16px; font-size: 14px !important; }
    .rh-links { order: 3; width: 100%; margin-left: 0; justify-content: space-between; gap: 0;
        border-top: 1px solid ${C.hairline}; padding-top: 4px; }
    .rh-links button { font-size: 13.5px; padding: 8px 6px; color: ${C.ivory}; text-shadow: 0 1px 8px rgba(0,0,0,.7); }
    .rh-links button::after { left: 6px; right: 6px; }

    .rh-grid { grid-template-columns: 1fr; align-items: end; padding: 24px 20px 30px; gap: 0; }
    .rh-eyebrow { font-size: 12.5px; letter-spacing: .2em; gap: 10px; text-shadow: 0 1px 10px rgba(0,0,0,.8); }
    .rh-rule { width: 26px; }
    .rh-h1 { font-size: clamp(44px, 12.6cqw, 64px); margin: 12px 0 14px; text-shadow: 0 2px 24px rgba(0,0,0,.55); }
    .rh-sub { font-size: 16.5px; line-height: 1.5; color: ${C.ivory}; text-shadow: 0 1px 12px rgba(0,0,0,.8); }
    .rh-ctas { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 22px; }
    .rh-btn { min-height: 52px; padding: 0 12px; font-size: 16px !important; }
    .rh-btn-line { background: rgba(23,20,17,.45) !important; }
    .rh-small { margin-top: 16px; font-size: 12.5px; letter-spacing: .12em; gap: 6px 10px; text-shadow: 0 1px 8px rgba(0,0,0,.8); }
    .rh-small button { letter-spacing: .12em; }
}

@media (prefers-reduced-motion: reduce) {
    .rh-in { animation: none; }
    .rh-btn, .rh-btn:hover { transition: none; transform: none; }
    .rh-media .rh-fill, .rh-panel:hover .rh-fill { transition: none; transform: none; }
}
`

addPropertyControls(RoccosHero, {
    logoImage: {
        type: ControlType.Image,
        title: "Logo",
    },
    heroEyebrow: {
        type: ControlType.String,
        title: "Eyebrow",
        defaultValue: "517 Kimberton Rd, Phoenixville",
    },
    heroHeadline: {
        type: ControlType.String,
        title: "Headline",
        description: "| = new line, *word* = gold italic accent",
        defaultValue: "The pie|your *town*|grew up on.",
    },
    heroSubheadline: {
        type: ControlType.String,
        title: "Subheadline",
        displayTextArea: true,
        defaultValue:
            "Hand-tossed pizza, cheesesteaks, hoagies piled with Boar’s Head, and real Italian dinners. Pickup, or delivery by our own drivers.",
    },
    phone: {
        type: ControlType.String,
        title: "Phone",
        defaultValue: PHONE,
    },
    featureLabel: {
        type: ControlType.String,
        title: "Photo Label",
        defaultValue: "Rocco’s Famous",
    },
    featureTitle: {
        type: ControlType.String,
        title: "Photo Title",
        defaultValue: "Jersey Shore Pizza",
    },
})
