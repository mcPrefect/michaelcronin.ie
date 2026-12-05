"use client";
import { useEffect, useState } from "react";
import PhotoWall from "./PhotoWall";

// Edit these to change the page content.
const EVENT = {
  date: "SAT 12 DEC",
  guests: 8,
  eircode: "V94DT0C",
  arrive: "1:00",
  mainTime: "3:00",
  dress: "Festive smart casual. Totally up to you.",
  dietary: "Let us know about any allergies or dietary needs",
};


const HOUSE = { lat: 52.65619029498375, lon: -8.569980283546881 };

const INK = "#2b2118";
const PAPER = "#f4e9d1";
const RED = "#b8301f";
const GREEN = "#1f5a3a";
const MUSTARD = "#e8b23a";
const MENU = [
  { icon: "mug", bg: "#e3a6a0", name: "Mulled Wine", desc: "", time: "ON ARRIVAL" },
  { icon: "board", bg: MUSTARD, name: "Charcuterie Board", desc: "", time: "2 PM" },
  { icon: "duck", bg: "#f2a6a0", name: "Roast Duck & Bacon", desc: "", group: "dinner" },
  { icon: "potato", bg: "#e9c98a", name: "Roast Potatoes", desc: "", group: "dinner" },
  { icon: "stuffing", bg: "#bcd9b0", name: "Potato Stuffing", desc: "", group: "dinner" },
  { icon: "veg", bg: "#f0b988", name: "Seasonal Vegetables", desc: "", group: "dinner" },
  { icon: "bowl", bg: "#9cc7d3", name: "Sides & Dessert", desc: "Totally optional. Bring something if you fancy, and add it below.", time: "" },
];

// Order: single items stay as they are; the 3 PM dishes collapse into one "Dinner" group.
const MENU_SECTIONS = (() => {
  const out = [];
  let group = null;
  for (const m of MENU) {
    if (m.group === "dinner") {
      if (!group) { group = { kind: "group", time: "3 PM", items: [] }; out.push(group); }
      group.items.push(m);
    } else out.push({ kind: "single", item: m });
  }
  return out;
})();
const BULB_COLORS = [RED, MUSTARD, GREEN, "#4aa3d8"];
const BULBS = [24, 68, 112, 157, 202, 247, 292, 337, 372].map((x, i) => ({ x, y: 34 + ((i * 7) % 3) * 6, c: BULB_COLORS[i % 4], d: (i % 4) * 0.45 }));
const WIRE = (() => {
  const pts = [{ x: -12, y: BULBS[0].y - 14 }, ...BULBS.map((b) => ({ x: b.x, y: b.y - 8 })), { x: 402, y: BULBS[BULBS.length - 1].y - 14 }];
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    d += ` Q${(a.x + b.x) / 2} ${Math.max(a.y, b.y) + 7} ${b.x} ${b.y}`;
  }
  return d;
})();
const FLAKES = Array.from({ length: 34 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 4 + ((i * 7) % 5),
  dur: 10 + ((i * 5) % 9),
  delay: -((i * 3) % 13),
  dx: ((i % 2 ? 1 : -1) * (14 + ((i * 11) % 30))),
}));
const XMAS_CSS = `
@keyframes xmas-fall { 0% { transform: translate3d(0,-8vh,0); } 50% { transform: translate3d(var(--dx),50vh,0); } 100% { transform: translate3d(0,108vh,0); } }
@keyframes xmas-glow { 0%,100% { opacity: .25; } 50% { opacity: 1; } }
.xmas-flake { position: fixed; top: 0; z-index: 5; pointer-events: none; border-radius: 50%; background: #e4eef5; box-shadow: 0 0 0 1px #8fb0c4; animation: xmas-fall linear infinite; will-change: transform; }
.xmas-halo { animation: xmas-glow 2.2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .xmas-flake { display: none; } .xmas-halo { animation: none; opacity: .6; } }
`;

function MenuIcon({ kind }) {
  const sw = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: "round", strokeLinecap: "round" };
  const icons = {
    board: (<g {...sw}><rect x="6" y="14" width="40" height="26" rx="5" fill="#d9a86a" /><circle cx="18" cy="25" r="6" fill={RED} /><circle cx="18" cy="25" r="2" fill="#f4e9d1" stroke="none" /><path d="M28 20 L42 28 L28 34Z" fill={MUSTARD} /><circle cx="34" cy="34" r="2.5" fill={GREEN} /><path d="M46 27 H52" fill="none" /></g>),
    duck: (<g {...sw}><path d="M10 34 C10 22 22 18 28 22 C30 14 38 12 40 20 L48 22 L40 26 C42 36 34 42 22 42 C14 42 10 38 10 34Z" fill="#fffaf0" /><circle cx="37" cy="19" r="1.8" fill={INK} stroke="none" /><path d="M20 32 q6 6 14 -2" fill="none" /></g>),
    potato: (<g {...sw}><ellipse cx="18" cy="30" rx="11" ry="8" fill="#c98b3c" transform="rotate(-15 18 30)" /><ellipse cx="36" cy="24" rx="10" ry="8" fill="#d9a04a" transform="rotate(15 36 24)" /><ellipse cx="34" cy="38" rx="10" ry="7" fill="#c98b3c" /><path d="M13 29 h4 M33 22 h4 M31 38 h4" fill="none" /></g>),
    stuffing: (<g {...sw}><path d="M8 26 H48 L44 42 H12Z" fill="#fffaf0" /><path d="M10 26 C12 16 20 16 24 20 C28 14 38 14 42 22 L46 26Z" fill="#d9a04a" /><circle cx="22" cy="23" r="1.5" fill={GREEN} stroke="none" /><circle cx="34" cy="21" r="1.5" fill={GREEN} stroke="none" /><path d="M20 10 q3 -4 0 -8 M30 10 q3 -4 0 -8" fill="none" /></g>),
    mug: (<g {...sw}><path d="M12 22 H38 V40 a6 6 0 0 1 -6 6 H18 a6 6 0 0 1 -6 -6Z" fill="#fffaf0" /><path d="M13 24 H37 V32 H13Z" fill="#8c1f3a" stroke="none" /><path d="M38 26 h5 a5 5 0 0 1 0 12 h-5" fill="none" /><path d="M20 20 q-3 -5 0 -9 M28 20 q-3 -5 0 -9" fill="none" /><path d="M16 14 L34 30" stroke={MUSTARD} strokeWidth="3.5" fill="none" /></g>),
    veg: (<g {...sw}><path d="M10 44 L24 20 L30 26Z" fill="#e8672a" transform="rotate(-8 20 32)" /><path d="M22 20 q-4 -8 -8 -8 M24 19 q0 -10 3 -12 M27 21 q6 -8 11 -6" fill="none" stroke={GREEN} strokeWidth="3" /><rect x="38" y="32" width="6" height="12" fill="#8fbf6a" /><circle cx="35" cy="30" r="7" fill={GREEN} /><circle cx="42" cy="27" r="7" fill={GREEN} /><circle cx="46" cy="33" r="6" fill={GREEN} /></g>),
    bowl: (<g {...sw}><path d="M8 28 H48 C48 40 40 46 28 46 C16 46 8 40 8 28Z" fill="#fffaf0" /><path d="M14 28 C14 18 22 14 28 18 C34 12 42 18 42 28Z" fill={RED} /><circle cx="24" cy="22" r="1.6" fill="#f4e9d1" stroke="none" /><circle cx="33" cy="22" r="1.6" fill="#f4e9d1" stroke="none" /></g>),
  };
  return <svg width="46" height="46" viewBox="0 0 56 56">{icons[kind]}</svg>;
}

const slab = { fontFamily: "var(--font-xmas-slab), serif", fontWeight: 400 };
const CATS = { side: "Side", dessert: "Dessert", drink: "Drink", other: "Other" };
const CAT_COLOR = { side: GREEN, dessert: RED, drink: MUSTARD, other: INK };

export default function ChristmasPage() {
  const [dishes, setDishes] = useState(null);
  // Google Maps everywhere, Apple Maps on iPhone/iPad
  const [mapsUrl, setMapsUrl] = useState(`https://www.google.com/maps/search/?api=1&query=${HOUSE.lat},${HOUSE.lon}`);
  useEffect(() => {
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (ios) setMapsUrl(`https://maps.apple.com/?ll=${HOUSE.lat},${HOUSE.lon}&q=Christmas%20Dinner`);
  }, []);
  const [shared, setShared] = useState(true);
  const [mine, setMine] = useState([]);
  const [form, setForm] = useState({ name: "", dish: "", category: "side" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { setMine(JSON.parse(localStorage.getItem("xmas26_mine") || "[]")); } catch {}
    load();
    const t = setInterval(load, 20000);
    return () => clearInterval(t);
  }, []);

  async function load() {
    try {
      const res = await fetch("/api/dishes", { cache: "no-store" });
      const data = await res.json();
      if (res.ok) { setDishes(data.dishes); setShared(data.shared); }
    } catch {}
  }

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/dishes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      const ids = [...mine, data.dish.id];
      setMine(ids);
      localStorage.setItem("xmas26_mine", JSON.stringify(ids));
      setForm({ ...form, dish: "" });
      await load();
    } catch (err) { setError(err.message); }
    setBusy(false);
  }

  async function remove(id) {
    await fetch("/api/dishes", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    await load();
  }

  const box = { border: `3px solid ${INK}`, background: "#fffaf0" };
  const input = { width: "100%", boxSizing: "border-box", border: `3px solid ${INK}`, background: "#fff", padding: "12px", fontSize: 16, fontFamily: "inherit", color: INK, borderRadius: 0 };

  return (
    <main style={{ minHeight: "100vh", background: PAPER, color: INK, fontFamily: "var(--font-xmas-sans), sans-serif", padding: 18, display: "flex", justifyContent: "center" }}>
      <style>{XMAS_CSS}</style>
      <div aria-hidden="true">
        {FLAKES.map((f, i) => (<span key={i} className="xmas-flake" style={{ left: `${f.left}%`, width: f.size, height: f.size, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, "--dx": `${f.dx}px` }} />))}
      </div>
      <div style={{ width: "100%", maxWidth: 480, display: "flex", flexDirection: "column", gap: 18 }}>
        <svg viewBox="-12 -4 414 90" width="100%" aria-hidden="true" style={{ display: "block", overflow: "visible", marginBottom: -6 }}>
          <path d={WIRE} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          {BULBS.map((b, i) => (
            <g key={i}>
              <circle className="xmas-halo" cx={b.x} cy={b.y + 10} r="20" fill={b.c} style={{ animationDelay: `${b.d}s` }} />
              <path d={`M${b.x - 4} ${b.y - 8} h8 v7 h-8z`} fill="#555" stroke={INK} strokeWidth="1.5" />
              <ellipse cx={b.x} cy={b.y + 10} rx="7.5" ry="12" fill={b.c} stroke={INK} strokeWidth="2.5" />
              <path d={`M${b.x - 3} ${b.y + 4} q-1 4 1 8`} stroke="#fffaf0" strokeWidth="2" fill="none" strokeLinecap="round" />
            </g>
          ))}
        </svg>
        <header style={{ background: RED, color: PAPER, padding: "28px 20px", textAlign: "center", border: `3px solid ${INK}`, boxShadow: `6px 6px 0 ${INK}`, transform: "rotate(-1.5deg)", margin: "8px 6px 0" }}>
          <div style={{ fontWeight: 700, letterSpacing: ".1em", fontSize: 12 }}>★ YASMIN &amp; MICHAEL INVITE YOU TO ★</div>
          <h1 style={{ ...slab, margin: "6px 0", fontSize: "clamp(40px, 13vw, 58px)", lineHeight: 1 }}>Christmas<br />Dinner</h1>
          <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: ".1em" }}>{EVENT.date}</div>
        </header>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }} aria-label="Times">
          {[{ l: "ARRIVE FROM", t: "1:00", bg: GREEN, fg: PAPER }, { l: "CHARCUTERIE", t: "2:00", bg: PAPER, fg: INK }, { l: "MAIN SERVED", t: "3:00", bg: MUSTARD, fg: INK }].map((x) => (
            <div key={x.l} style={{ background: x.bg, color: x.fg, padding: "12px 4px", border: `3px solid ${INK}`, textAlign: "center" }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".1em" }}>{x.l}</div>
              <div style={{ ...slab, fontSize: 25, whiteSpace: "nowrap" }}>{x.t}<small style={{ fontSize: 12 }}> pm</small></div>
            </div>
          ))}
        </section>

        <section style={{ ...box, padding: 20 }}>
          <h2 style={{ ...slab, margin: "0 0 14px", fontSize: 28, color: RED, textAlign: "center" }}>— The Menu —</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {MENU_SECTIONS.map((sec) => sec.kind === "group" ? (
              <div key="dinner" style={{ border: `3px solid ${INK}`, background: "#f6ead0", padding: "14px 14px 4px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                  <span style={{ background: INK, color: PAPER, fontWeight: 700, fontSize: 12, padding: "3px 8px", letterSpacing: ".05em" }}>{sec.time}</span>
                  <span style={{ ...slab, fontSize: 20, color: GREEN }}>The Dinner</span>
                </div>
                {sec.items.map((m, i) => (
                  <div key={m.name} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 0", borderTop: `2px dotted ${INK}` }}>
                    <span aria-hidden="true" style={{ flex: "none", width: 52, height: 52, background: m.bg, border: `3px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center" }}><MenuIcon kind={m.icon} /></span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ ...slab, display: "block", fontSize: 17, lineHeight: 1.15 }}>{m.name}</span>
                      {m.desc && <span style={{ display: "block", fontSize: 14, lineHeight: 1.4, marginTop: 2 }}>{m.desc}</span>}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div key={sec.item.name} style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <span aria-hidden="true" style={{ flex: "none", width: 64, height: 64, background: sec.item.bg, border: `3px solid ${INK}`, boxShadow: `3px 3px 0 ${INK}`, display: "flex", alignItems: "center", justifyContent: "center" }}><MenuIcon kind={sec.item.icon} /></span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  {sec.item.time && <span style={{ display: "inline-block", marginBottom: 4, background: INK, color: PAPER, fontFamily: "var(--font-xmas-sans), sans-serif", fontWeight: 700, fontSize: 11, padding: "3px 7px", letterSpacing: ".05em" }}>{sec.item.time}</span>}
                  <span style={{ ...slab, display: "block", fontSize: 19, lineHeight: 1.15 }}>{sec.item.name}</span>
                  {sec.item.desc && <span style={{ display: "block", fontSize: 14, lineHeight: 1.4, marginTop: 2 }}>{sec.item.desc}</span>}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section style={box}>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${EVENT.eircode} in your maps app`} style={{ display: "block", position: "relative", textDecoration: "none" }}>
            <svg viewBox="0 0 1275 744" width="100%" role="img" aria-label="Illustrated map: the house sits east of Limerick, near the M7, with Thomond Park, King John's Castle and the University of Limerick marked" style={{ display: "block" }}><rect x="-50" y="-50" width="1500" height="900" fill="#f4e9d1"/><g fill="#cfe3c3"><path d="M960 300 L1090 330 L1110 400 L1040 450 L960 430Z"/><path d="M690 140 L760 170 L740 250 L690 240Z"/><path d="M20 30 L90 40 L80 110 L10 100Z"/><path d="M40 540 L180 560 L170 650 L30 620Z"/><path d="M1060 0 L1275 0 L1275 120 L1120 90Z"/><path d="M700 560 L800 600 L760 650 L690 620Z"/><path d="M960 520 L1060 540 L1000 600 L940 580Z"/><path d="M840 80 L930 70 L950 150 L860 160Z"/></g><path d="M250 300 L360 270 L430 320 L380 380 L280 370Z" fill="#e8b23a" opacity=".45"/><path d="M510 -10 C600 30 680 80 690 170 C700 200 740 190 760 140 C780 90 800 60 870 40 C950 25 1050 20 1140 0" fill="none" stroke="#9cc7d3" strokeWidth="26" strokeLinecap="round"/><path d="M240 -10 C230 60 280 120 310 180 C330 230 330 260 290 290 C220 330 100 350 -10 395" fill="none" stroke="#9cc7d3" strokeWidth="30" strokeLinecap="round"/><path d="M810 290 C860 340 900 400 920 470 C940 540 990 600 1010 640" fill="none" stroke="#9cc7d3" strokeWidth="8" strokeLinecap="round"/><path d="M330 240 L580 290 L700 322 L790 285 L960 235 L1120 220 L1285 210" fill="none" stroke="#2b2118" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round"/><path d="M330 240 L580 290 L700 322 L790 285 L960 235 L1120 220 L1285 210" fill="none" stroke="#f4e9d1" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"/><path d="M400 375 L500 430 L620 480 L760 540 L870 545 L1000 600" fill="none" stroke="#2b2118" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round"/><path d="M400 375 L500 430 L620 480 L760 540 L870 545 L1000 600" fill="none" stroke="#f4e9d1" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"/><path d="M950 235 C960 330 1010 420 1020 520 L1000 600" fill="none" stroke="#2b2118" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round"/><path d="M950 235 C960 330 1010 420 1020 520 L1000 600" fill="none" stroke="#f4e9d1" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/><path d="M1285 470 L1180 470 L1000 610 L770 754" fill="none" stroke="#2b2118" strokeWidth="32" strokeLinecap="round" strokeLinejoin="round"/><path d="M1285 470 L1180 470 L1000 610 L770 754" fill="none" stroke="#e8672a" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round"/><path d="M1285 720 L1180 690 L1070 625 L1000 600" fill="none" stroke="#2b2118" strokeWidth="32" strokeLinecap="round" strokeLinejoin="round"/><path d="M1285 720 L1180 690 L1070 625 L1000 600" fill="none" stroke="#e8672a" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round"/><path d="M-10 690 L300 700 L570 754" fill="none" stroke="#2b2118" strokeWidth="32" strokeLinecap="round" strokeLinejoin="round"/><path d="M-10 690 L300 700 L570 754" fill="none" stroke="#e8b23a" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round"/><g transform="translate(1000 270) scale(.62)"><rect x="-44" y="-24" width="88" height="48" rx="10" fill="#f4e9d1" stroke="#2b2118" strokeWidth="5"/><text y="12" textAnchor="middle" fontSize="30" fontWeight="700" fill="#2b2118" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}>R445</text></g><g transform="translate(1180 455) scale(.62)"><rect x="-44" y="-24" width="88" height="48" rx="10" fill="#f4e9d1" stroke="#2b2118" strokeWidth="5"/><text y="12" textAnchor="middle" fontSize="30" fontWeight="700" fill="#2b2118" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}>M7</text></g><g transform="translate(1115 650) scale(.62)"><rect x="-44" y="-24" width="88" height="48" rx="10" fill="#f4e9d1" stroke="#2b2118" strokeWidth="5"/><text y="12" textAnchor="middle" fontSize="30" fontWeight="700" fill="#2b2118" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}>N24</text></g><g transform="translate(335 150)" stroke="#2b2118" strokeWidth="4" fill="#e8b23a"><path d="M-28 22 V-8 h10 v-10 h8 v10 h8 v-10 h8 v10 h8 v-10 h8 v10 h10 V22Z"/><path d="M-6 22 v-16 a6 6 0 0 1 12 0 v16" fill="#2b2118"/></g><text x="335" y="205" fontSize="17" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#f4e9d1" stroke="#f4e9d1" strokeWidth="8" strokeLinejoin="round">KING JOHN&apos;S CASTLE</text><text x="335" y="205" fontSize="17" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#2b2118">KING JOHN&apos;S CASTLE</text><g transform="translate(110 150)" stroke="#2b2118" strokeWidth="5" fill="none" strokeLinecap="round"><path d="M-18 -26 V10 M18 -26 V10 M-18 -6 H18 M0 -6 V26"/></g><text x="110" y="205" fontSize="17" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#f4e9d1" stroke="#f4e9d1" strokeWidth="8" strokeLinejoin="round">THOMOND PARK</text><text x="110" y="205" fontSize="17" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#2b2118">THOMOND PARK</text><g transform="translate(890 100)" stroke="#2b2118" strokeWidth="4" fill="#e8672a"><path d="M-30 24 V-4 L0 -22 L30 -4 V24Z"/><rect x="-6" y="6" width="12" height="18" fill="#f4e9d1"/><path d="M0 -22 V-36" fill="none"/><path d="M0 -36 l16 5 l-16 5z" fill="#b8301f"/></g><text x="890" y="160" fontSize="17" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#f4e9d1" stroke="#f4e9d1" strokeWidth="8" strokeLinejoin="round">UNIV. OF LIMERICK</text><text x="890" y="160" fontSize="17" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#2b2118">UNIV. OF LIMERICK</text><g transform="translate(1070 110)" stroke="#2b2118" strokeWidth="4"><ellipse rx="34" ry="22" fill="#1f5a3a"/><ellipse rx="18" ry="10" fill="#cfe3c3"/></g><text x="1070" y="165" fontSize="17" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#f4e9d1" stroke="#f4e9d1" strokeWidth="8" strokeLinejoin="round">UL ARENA</text><text x="1070" y="165" fontSize="17" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#2b2118">UL ARENA</text><g transform="translate(235 405)" stroke="#2b2118" strokeWidth="4"><rect x="-4" y="6" width="8" height="18" fill="#8a5a2b"/><circle cy="-6" r="22" fill="#1f5a3a"/></g><text x="235" y="455" fontSize="17" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#f4e9d1" stroke="#f4e9d1" strokeWidth="8" strokeLinejoin="round">PEOPLE&apos;S PARK</text><text x="235" y="455" fontSize="17" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#2b2118">PEOPLE&apos;S PARK</text><g transform="translate(380 490)" stroke="#2b2118" strokeWidth="4"><rect x="-24" y="-22" width="48" height="38" rx="9" fill="#4aa3d8"/><rect x="-16" y="-14" width="32" height="14" fill="#f4e9d1"/><circle cx="-12" cy="8" r="3" fill="#2b2118"/><circle cx="12" cy="8" r="3" fill="#2b2118"/><path d="M-22 26 H22" fill="none"/></g><text x="380" y="535" fontSize="17" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#f4e9d1" stroke="#f4e9d1" strokeWidth="8" strokeLinejoin="round">COLBERT STATION</text><text x="380" y="535" fontSize="17" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#2b2118">COLBERT STATION</text><g transform="translate(200 520)" stroke="#2b2118" strokeWidth="4"><path d="M-30 -4 L0 -22 L30 -4Z" fill="#e8b23a"/><rect x="-24" y="-4" width="48" height="26" fill="#f4e9d1"/><path d="M-12 -4 V22 M0 -4 V22 M12 -4 V22" fill="none"/></g><text x="200" y="570" fontSize="16" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#f4e9d1" stroke="#f4e9d1" strokeWidth="8" strokeLinejoin="round">MARY IMMACULATE COLLEGE</text><text x="200" y="570" fontSize="16" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#2b2118">MARY IMMACULATE COLLEGE</text><g transform="translate(1085 340)" stroke="#2b2118" strokeWidth="4"><path d="M0 24 V-24" fill="none"/><path d="M0 -24 l22 8 l-22 8z" fill="#b8301f"/><ellipse cy="26" rx="22" ry="6" fill="#1f5a3a"/></g><text x="1085" y="392" fontSize="17" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#f4e9d1" stroke="#f4e9d1" strokeWidth="8" strokeLinejoin="round">GOLF CLUB</text><text x="1085" y="392" fontSize="17" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}  fill="#2b2118">GOLF CLUB</text><text x="340" y="335" fontSize="44" fontWeight="400" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-slab), serif" }}  fill="#f4e9d1" stroke="#f4e9d1" strokeWidth="8" strokeLinejoin="round">LIMERICK</text><text x="340" y="335" fontSize="44" fontWeight="400" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-xmas-slab), serif" }}  fill="#2b2118">LIMERICK</text><text x="500" y="80" fontSize="36" fontWeight="400" letterSpacing="2" textAnchor="start" font-family="Georgia, serif" fontStyle="italic" fill="#f4e9d1" stroke="#f4e9d1" strokeWidth="8" strokeLinejoin="round">River Shannon</text><text x="500" y="80" fontSize="36" fontWeight="400" letterSpacing="2" textAnchor="start" font-family="Georgia, serif" fontStyle="italic" fill="#3c7f96">River Shannon</text><g transform="translate(947 437) scale(2.6) translate(-13 -32)"><path d="M13 32 C13 32 3 20 3 12 a10 10 0 1 1 20 0 C23 20 13 32 13 32Z" fill="#b8301f" stroke="#2b2118" strokeWidth="2.5"/><circle cx="13" cy="12" r="3.5" fill="#f4e9d1"/></g><g transform="translate(90 680)"><circle r="40" fill="#f4e9d1" stroke="#2b2118" strokeWidth="5"/><path d="M0 -30 L10 0 L0 30 L-10 0Z" fill="#b8301f" stroke="#2b2118" strokeWidth="3"/><text y="-48" textAnchor="middle" fontSize="28" fontWeight="700" fill="#2b2118" style={{ fontFamily: "var(--font-xmas-sans), sans-serif" }}>N</text></g><rect x="6.0" y="6.0" width="1263.0" height="732.0" fill="none" stroke="#2b2118" strokeWidth="8"/></svg>
            <span style={{ position: "absolute", left: 10, bottom: 10, background: MUSTARD, border: `3px solid ${INK}`, padding: "6px 10px", fontWeight: 700, fontSize: 13, color: INK, boxShadow: `3px 3px 0 ${INK}` }}>TAP TO OPEN MAPS</span>
          </a>
          <div style={{ padding: "12px 16px", fontSize: 14, borderTop: `3px solid ${INK}` }}>
            <b>Eircode: {EVENT.eircode}</b>
            <div style={{ marginTop: 6 }}><b>Parking:</b> relaxed. Park in any free space in the housing estate.</div>
          </div>
        </section>

        <section style={{ ...box, padding: 20 }}>
          <h2 style={{ ...slab, margin: "0 0 6px", fontSize: 26, color: GREEN, textAlign: "center" }}>Wanna bring a dish?</h2>
          <div style={{ textAlign: "center", marginBottom: 8 }}><span style={{ display: "inline-block", background: MUSTARD, border: `2px solid ${INK}`, fontWeight: 700, fontSize: 11, letterSpacing: ".12em", padding: "3px 8px" }}>TOTALLY OPTIONAL</span></div>
          <p style={{ margin: "0 0 14px", fontSize: 14, lineHeight: 1.5, textAlign: "center" }}>No pressure at all! If you'd like to make a side or a dessert, it'd be hugely appreciated. Pop it on the list so we can see what's coming, and so anyone else planning to make something can see what's already being brought.</p>

          <div aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
            {dishes === null && <div style={{ fontSize: 14, textAlign: "center" }}>Loading the list…</div>}
            {dishes && dishes.length === 0 && <div style={{ fontSize: 14, textAlign: "center", fontStyle: "italic" }}>Nothing on the list yet. No rush!</div>}
            {dishes && dishes.map((d) => (
              <div key={d.id} style={{ display: "flex", alignItems: "center", gap: 10, border: `2px solid ${INK}`, background: "#fff", padding: "8px 10px" }}>
                <span style={{ background: CAT_COLOR[d.category] || INK, color: d.category === "drink" ? INK : PAPER, fontSize: 11, fontWeight: 700, padding: "3px 6px", letterSpacing: ".05em" }}>{(CATS[d.category] || "Other").toUpperCase()}</span>
                <span style={{ flex: 1, fontSize: 15, minWidth: 0, overflowWrap: "anywhere" }}><b>{d.dish}</b> <span style={{ opacity: 0.8 }}>· {d.name}</span></span>
                {mine.includes(d.id) && <button onClick={() => remove(d.id)} aria-label={`Remove ${d.dish}`} style={{ border: `2px solid ${INK}`, background: PAPER, fontWeight: 700, cursor: "pointer", minWidth: 44, minHeight: 44, color: INK }}>✕</button>}
              </div>
            ))}
          </div>

          {!open && <button type="button" onClick={() => setOpen(true)} style={{ width: "100%", background: GREEN, color: PAPER, border: `3px solid ${INK}`, padding: 14, ...slab, fontSize: 18, cursor: "pointer", minHeight: 48 }}>Sure, I&apos;ll bring something</button>}
          {open && (
          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <label style={{ fontSize: 13, fontWeight: 700 }}>Your name
                <input style={{ ...input, marginTop: 4 }} value={form.name} maxLength={40} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="given-name" required />
              </label>
              <label style={{ fontSize: 13, fontWeight: 700 }}>What are you making?
                <input style={{ ...input, marginTop: 4 }} value={form.dish} maxLength={70} onChange={(e) => setForm({ ...form, dish: e.target.value })} placeholder="e.g. Honey roasted parsnips" required />
              </label>
              <label style={{ fontSize: 13, fontWeight: 700 }}>Type
                <select style={{ ...input, marginTop: 4 }} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {Object.entries(CATS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </label>
              {error && <div role="alert" style={{ color: RED, fontWeight: 700, fontSize: 14 }}>{error}</div>}
              <button type="submit" disabled={busy} style={{ background: INK, color: PAPER, border: 0, padding: 16, ...slab, fontSize: 20, cursor: "pointer", boxShadow: `5px 5px 0 ${RED}`, minHeight: 48, opacity: busy ? 0.7 : 1 }}>{busy ? "ADDING…" : "ADD MY DISH →"}</button>
              {!shared && <div style={{ fontSize: 12, opacity: 0.8 }}>Preview mode: the list is not saved between server restarts.</div>}
            </form>
          )}
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 14 }}>
          <div style={{ background: MUSTARD, border: `3px solid ${INK}`, padding: "12px 14px" }}><b style={{ letterSpacing: ".08em" }}>DRESS CODE</b> <span style={{ fontSize: 12 }}>(if you fancy)</span><br />{EVENT.dress}</div>
          <div style={{ background: GREEN, color: PAPER, border: `3px solid ${INK}`, padding: "12px 14px" }}><b style={{ letterSpacing: ".08em" }}>DIETARY</b><br />{EVENT.dietary}</div>
        </section>
        <PhotoWall />
        <footer style={{ textAlign: "center", padding: "6px 0 32px" }}>
          <svg width="90" height="34" viewBox="0 0 90 34" aria-hidden="true" style={{ display: "block", margin: "0 auto" }}><path d="M45 20 q-18 -16 -34 -2 q16 15 34 2z M45 20 q18 -16 34 -2 q-16 15 -34 2z" fill={GREEN} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" /><circle cx="40" cy="23" r="6" fill={RED} stroke={INK} strokeWidth="2.5" /><circle cx="51" cy="24" r="6" fill={RED} stroke={INK} strokeWidth="2.5" /></svg>
          <div style={{ ...slab, fontSize: 22, color: RED, marginTop: 4 }}>See you on the 12th!</div>
          <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>Yasmin &amp; Michael</div>
        </footer>
      </div>
    </main>
  );
}
