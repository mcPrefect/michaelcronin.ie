"use client";

const sampleBooks = [
  { title: "ITALIA",      subtitle: "June 2026",   h: 88, w: 62 },
  { title: "EDINBURGH",   subtitle: "Jan 2025",    h: 82, w: 54 },
  { title: "LONDON",      subtitle: "July 2024",   h: 86, w: 52 },
  { title: "KILKENNY",    subtitle: "Coming Soon", h: 79, w: 55 },
  { title: "ANNIVERSARY", subtitle: "Sept 2024",   h: 93, w: 60 },
  { title: "FLAGMOUNT",   subtitle: "Coming Soon", h: 90, w: 52 },
];

// ─── STYLE 1: Art Deco ──────────────────────────────────────────
function BookArtDeco({ book, idx }) {
  const palettes = [
    { spine: "#1a2744", accent: "#c9a84c" },
    { spine: "#6b1a28", accent: "#e8c87a" },
    { spine: "#1a3d2e", accent: "#b8d4a0" },
    { spine: "#3d1a4a", accent: "#d4a8e8" },
    { spine: "#1a3a44", accent: "#a0ccd8" },
    { spine: "#442a1a", accent: "#e0b888" },
  ];
  const p = palettes[idx % palettes.length];
  const H = Math.round((book.h / 100) * 300);
  return (
    <div className="flex flex-shrink-0" style={{ height: H, alignSelf: "flex-end" }}>
      <div style={{ width: book.w, height: "100%", backgroundColor: p.spine, position: "relative", boxShadow: "inset -4px 0 12px rgba(0,0,0,0.3), 2px 0 8px rgba(0,0,0,0.2)" }}>
        {/* Top ornament */}
        <div style={{ position: "absolute", top: 10, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <div style={{ width: "80%", height: 1.5, backgroundColor: p.accent }} />
          <div style={{ width: "80%", height: 0.5, backgroundColor: p.accent, marginTop: 2 }} />
          <div style={{ width: 6, height: 6, backgroundColor: p.accent, transform: "rotate(45deg)", marginTop: 2 }} />
        </div>
        {/* Title */}
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
          <span style={{ color: p.accent, fontSize: 12, fontWeight: 800, letterSpacing: "0.25em" }}>{book.title}</span>
        </div>
        {/* Bottom ornament */}
        <div style={{ position: "absolute", bottom: 10, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <span style={{ color: p.accent, fontSize: 8, letterSpacing: "0.15em", writingMode: "vertical-rl", transform: "rotate(180deg)", opacity: 0.7, marginBottom: 4 }}>{book.subtitle}</span>
          <div style={{ width: 6, height: 6, backgroundColor: p.accent, transform: "rotate(45deg)", opacity: 0.7 }} />
          <div style={{ width: "80%", height: 0.5, backgroundColor: p.accent, marginTop: 2 }} />
          <div style={{ width: "80%", height: 1.5, backgroundColor: p.accent }} />
        </div>
      </div>
      <div style={{ width: 13, height: "100%", background: `repeating-linear-gradient(to bottom, #e8dcc8ff 0px, #e8dcc8ff 1.5px, #e8dcc888 1.5px, #e8dcc888 2.5px)`, boxShadow: "2px 0 5px rgba(0,0,0,0.15)" }} />
    </div>
  );
}

// ─── STYLE 2: Penguin Classics ──────────────────────────────────
function BookPenguin({ book, idx }) {
  const bands = ["#e8550a","#1a5499","#1a7a3a","#8a1a1a","#5a1a7a","#1a5a6a"];
  const color = bands[idx % bands.length];
  const H = Math.round((book.h / 100) * 300);
  return (
    <div className="flex flex-shrink-0" style={{ height: H, alignSelf: "flex-end" }}>
      <div style={{ width: book.w, height: "100%", backgroundColor: "#faf6f0", position: "relative", boxShadow: "inset -2px 0 6px rgba(0,0,0,0.08), 2px 0 5px rgba(0,0,0,0.1)", borderLeft: "1px solid rgba(0,0,0,0.06)" }}>
        {/* Coloured band */}
        <div style={{ position: "absolute", top: "28%", left: 0, right: 0, height: "44%", backgroundColor: color }} />
        {/* Title above band */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "28%", display: "flex", alignItems: "center", justifyContent: "center", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
          <span style={{ color: "#1a1a1a", fontSize: 11, fontWeight: 800, letterSpacing: "0.2em" }}>{book.title}</span>
        </div>
        {/* Subtitle inside band */}
        <div style={{ position: "absolute", top: "28%", left: 0, right: 0, height: "44%", display: "flex", alignItems: "center", justifyContent: "center", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
          <span style={{ color: "#fff", fontSize: 8, letterSpacing: "0.15em", opacity: 0.9 }}>{book.subtitle}</span>
        </div>
        {/* Bottom: michaelcronin.ie */}
        <div style={{ position: "absolute", bottom: 10, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <span style={{ color: "#999", fontSize: 7, letterSpacing: "0.1em", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>michaelcronin.ie</span>
        </div>
      </div>
      <div style={{ width: 13, height: "100%", background: `repeating-linear-gradient(to bottom, #e8e0d4ff 0px, #e8e0d4ff 1.5px, #e8e0d488 1.5px, #e8e0d488 2.5px)`, boxShadow: "2px 0 5px rgba(0,0,0,0.1)" }} />
    </div>
  );
}

// ─── STYLE 3: Risograph / Zine ──────────────────────────────────
function BookRiso({ book, idx }) {
  const combos = [
    { bg: "#f2622e", ink: "#1a1a2e" },
    { bg: "#f7c948", ink: "#1a2a1a" },
    { bg: "#3ecfb2", ink: "#1a1a2a" },
    { bg: "#e84393", ink: "#1a1a2a" },
    { bg: "#7b4fff", ink: "#fff8e8" },
    { bg: "#2ecc71", ink: "#1a1a2a" },
  ];
  const c = combos[idx % combos.length];
  const H = Math.round((book.h / 100) * 300);
  return (
    <div className="flex flex-shrink-0" style={{ height: H, alignSelf: "flex-end" }}>
      <div style={{ width: book.w, height: "100%", backgroundColor: c.bg, position: "relative", boxShadow: "3px 0 0 rgba(0,0,0,0.25)" }}>
        {/* Ink band at bottom ~35% */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "35%", backgroundColor: c.ink }} />
        {/* Title */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "65%", display: "flex", alignItems: "center", justifyContent: "center", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
          <span style={{ color: c.ink, fontSize: 13, fontWeight: 900, letterSpacing: "0.15em" }}>{book.title}</span>
        </div>
        {/* Subtitle in ink band */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "35%", display: "flex", alignItems: "center", justifyContent: "center", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
          <span style={{ color: c.bg, fontSize: 8, letterSpacing: "0.12em", opacity: 0.8 }}>{book.subtitle}</span>
        </div>
        {/* Noise overlay (simulated with repeating gradient) */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)", pointerEvents: "none" }} />
      </div>
      <div style={{ width: 13, height: "100%", background: `repeating-linear-gradient(to bottom, #c8c0b4ff 0px, #c8c0b4ff 1.5px, #c8c0b488 1.5px, #c8c0b488 2.5px)`, boxShadow: "2px 0 5px rgba(0,0,0,0.15)" }} />
    </div>
  );
}

// ─── STYLE 4: Fabric / Textured Cloth ───────────────────────────
function BookFabric({ book, idx }) {
  const cloths = [
    { base: "#4a6741", thread: "#7aaa6a", text: "#e8f0e0" },
    { base: "#3a4a72", thread: "#6a8ac8", text: "#dce4f8" },
    { base: "#724a3a", thread: "#c87a5a", text: "#f8e4dc" },
    { base: "#5a3a72", thread: "#9a6ac8", text: "#f0dce8" },
    { base: "#3a6a72", thread: "#5aaab8", text: "#dcf0f8" },
    { base: "#724a5a", thread: "#c86a8a", text: "#f8dce4" },
  ];
  const c = cloths[idx % cloths.length];
  const H = Math.round((book.h / 100) * 300);
  return (
    <div className="flex flex-shrink-0" style={{ height: H, alignSelf: "flex-end" }}>
      <div style={{
        width: book.w, height: "100%", position: "relative",
        backgroundColor: c.base,
        backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.04) 2px, rgba(255,255,255,0.04) 4px), repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.04) 2px, rgba(255,255,255,0.04) 4px)`,
        boxShadow: "inset -3px 0 10px rgba(0,0,0,0.2), 2px 0 6px rgba(0,0,0,0.15)",
      }}>
        <div style={{ position: "absolute", top: 12, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
          <div style={{ width: "70%", height: 1, backgroundColor: c.thread, opacity: 0.6 }} />
          <div style={{ width: "40%", height: 1, backgroundColor: c.thread, opacity: 0.4 }} />
        </div>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
          <span style={{ color: c.text, fontSize: 12, fontWeight: 700, letterSpacing: "0.22em", textShadow: "0 1px 3px rgba(0,0,0,0.3)" }}>{book.title}</span>
        </div>
        <div style={{ position: "absolute", bottom: 12, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
          <span style={{ color: c.text, fontSize: 8, opacity: 0.5, letterSpacing: "0.12em", writingMode: "vertical-rl", transform: "rotate(180deg)", marginBottom: 4 }}>{book.subtitle}</span>
          <div style={{ width: "40%", height: 1, backgroundColor: c.thread, opacity: 0.4 }} />
          <div style={{ width: "70%", height: 1, backgroundColor: c.thread, opacity: 0.6 }} />
        </div>
      </div>
      <div style={{ width: 13, height: "100%", background: `repeating-linear-gradient(to bottom, #d8d0c4ff 0px, #d8d0c4ff 1.5px, #d8d0c488 1.5px, #d8d0c488 2.5px)`, boxShadow: "2px 0 5px rgba(0,0,0,0.12)" }} />
    </div>
  );
}

// ─── STYLE 5: Neon Glow (charcoal + neon) ───────────────────────
function BookNeon({ book, idx }) {
  const neons = [
    { spine: "#1a1a2e", glow: "#00f5ff", text: "#00f5ff" },
    { spine: "#1a1a2e", glow: "#ff2d78", text: "#ff2d78" },
    { spine: "#1a1a2e", glow: "#aaff00", text: "#aaff00" },
    { spine: "#1a1a2e", glow: "#ff8800", text: "#ff8800" },
    { spine: "#1a1a2e", glow: "#cc44ff", text: "#cc44ff" },
    { spine: "#1a1a2e", glow: "#00ffaa", text: "#00ffaa" },
  ];
  const n = neons[idx % neons.length];
  const H = Math.round((book.h / 100) * 300);
  return (
    <div className="flex flex-shrink-0" style={{ height: H, alignSelf: "flex-end" }}>
      <div style={{ width: book.w, height: "100%", backgroundColor: n.spine, position: "relative", boxShadow: `inset -2px 0 8px rgba(0,0,0,0.5), 0 0 12px ${n.glow}33` }}>
        <div style={{ position: "absolute", top: 12, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <div style={{ width: "70%", height: 1, backgroundColor: n.glow, boxShadow: `0 0 6px ${n.glow}` }} />
        </div>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
          <span style={{ color: n.text, fontSize: 12, fontWeight: 800, letterSpacing: "0.25em", textShadow: `0 0 8px ${n.glow}, 0 0 20px ${n.glow}88` }}>{book.title}</span>
        </div>
        <div style={{ position: "absolute", bottom: 12, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <span style={{ color: n.text, fontSize: 8, opacity: 0.6, letterSpacing: "0.15em", writingMode: "vertical-rl", transform: "rotate(180deg)", marginBottom: 4, textShadow: `0 0 6px ${n.glow}` }}>{book.subtitle}</span>
          <div style={{ width: "70%", height: 1, backgroundColor: n.glow, boxShadow: `0 0 6px ${n.glow}` }} />
        </div>
      </div>
      <div style={{ width: 13, height: "100%", background: `repeating-linear-gradient(to bottom, #2a2a3aff 0px, #2a2a3aff 1.5px, #2a2a3a88 1.5px, #2a2a3a88 2.5px)`, boxShadow: "2px 0 5px rgba(0,0,0,0.3)" }} />
    </div>
  );
}

// ─── STYLE 6: Stripe Pattern ─────────────────────────────────────
function BookStripe({ book, idx }) {
  const patterns = [
    { c1: "#e84040", c2: "#ffffff", text: "#1a1a1a", pages: "#f0c8c8" },
    { c1: "#2060c0", c2: "#ffffff", text: "#ffffff", pages: "#c8d4f0" },
    { c1: "#208060", c2: "#e8f8e8", text: "#0a3a28", pages: "#c8e8d8" },
    { c1: "#c06020", c2: "#fdf4ec", text: "#3a1808", pages: "#f0d8c0" },
    { c1: "#602080", c2: "#f8ecfc", text: "#f8ecfc", pages: "#dcc8ec" },
    { c1: "#1a8080", c2: "#ecfcfc", text: "#0a2a2a", pages: "#c8ecec" },
  ];
  const p = patterns[idx % patterns.length];
  const H = Math.round((book.h / 100) * 300);
  return (
    <div className="flex flex-shrink-0" style={{ height: H, alignSelf: "flex-end" }}>
      <div style={{
        width: book.w, height: "100%", position: "relative",
        backgroundImage: `repeating-linear-gradient(45deg, ${p.c1} 0px, ${p.c1} 5px, ${p.c2} 5px, ${p.c2} 10px)`,
        boxShadow: "2px 0 6px rgba(0,0,0,0.15)",
      }}>
        {/* Title band in centre */}
        <div style={{ position: "absolute", top: "20%", bottom: "20%", left: 0, right: 0, backgroundColor: p.c1, display: "flex", alignItems: "center", justifyContent: "center", writingMode: "vertical-rl", transform: "rotate(180deg)", flexDirection: "column", gap: 4 }}>
          <span style={{ color: p.c2, fontSize: 12, fontWeight: 900, letterSpacing: "0.2em" }}>{book.title}</span>
          <span style={{ color: p.c2, fontSize: 8, opacity: 0.7, letterSpacing: "0.1em" }}>{book.subtitle}</span>
        </div>
      </div>
      <div style={{ width: 13, height: "100%", background: `repeating-linear-gradient(to bottom, ${p.pages}ff 0px, ${p.pages}ff 1.5px, ${p.pages}88 1.5px, ${p.pages}88 2.5px)`, boxShadow: "2px 0 5px rgba(0,0,0,0.1)" }} />
    </div>
  );
}

const STYLES = [
  { name: "1 — Art Deco",             desc: "Rich dark spines with gold geometric ornaments",    Component: BookArtDeco  },
  { name: "2 — Penguin Classics",     desc: "White spine with bold coloured band — very iconic", Component: BookPenguin  },
  { name: "3 — Risograph / Zine",     desc: "Bold flat two-tone, indie print aesthetic",         Component: BookRiso     },
  { name: "4 — Fabric / Cloth Bound", desc: "Woven textile look, earthy tones",                  Component: BookFabric   },
  { name: "5 — Neon on Charcoal",     desc: "Near-black spine with glowing neon accents",        Component: BookNeon     },
  { name: "6 — Diagonal Stripe",      desc: "Each book a repeating pattern with central band",   Component: BookStripe   },
];

const SHELF = "linear-gradient(to bottom, #b08040 0%, #8a6020 50%, #604010 100%)";

export default function BookStyles() {
  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#ffffff", padding: "48px 40px", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 22, fontWeight: 800, color: "#111", marginBottom: 6 }}>Book Style Options</h1>
      <p style={{ fontSize: 13, color: "#999", marginBottom: 56 }}>All shown on white — tell me which you like and I'll apply it</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 64 }}>
        {STYLES.map(({ name, desc, Component }) => (
          <div key={name}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: "#222", marginBottom: 2 }}>{name}</h2>
            <p style={{ fontSize: 12, color: "#aaa", marginBottom: 20 }}>{desc}</p>
            <div style={{ position: "relative", height: 340 }}>
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 20, background: SHELF, boxShadow: "0 -2px 6px rgba(0,0,0,0.15), 0 6px 16px rgba(0,0,0,0.2)" }} />
              <div style={{ display: "flex", alignItems: "flex-end", height: "100%", paddingBottom: 20, paddingLeft: 16, gap: 3 }}>
                {sampleBooks.map((book, i) => (
                  <Component key={i} book={book} idx={i} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 80, fontSize: 11, color: "#ddd" }}>Dev only — delete /app/book-styles when done</p>
    </main>
  );
}
