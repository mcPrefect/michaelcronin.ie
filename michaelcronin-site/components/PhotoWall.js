"use client";
import { createElement, useEffect, useRef, useState } from "react";
import { upload } from "@vercel/blob/client";

const INK = "#2b2118";
const PAPER = "#f4e9d1";
const RED = "#b8301f";
const GREEN = "#1f5a3a";
const slab = { fontFamily: "var(--font-xmas-slab), serif", fontWeight: 400 };
const KEY = "xmas26_photos";

// Shrinks big phone photos before upload (max 2000px, JPEG). Falls back to the original file.
async function shrink(file) {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * scale);
    c.height = Math.round(bmp.height * scale);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.85));
    return blob && blob.size < file.size ? blob : file;
  } catch { return file; }
}

export default function PhotoWall() {
  const [photos, setPhotos] = useState(null);
  const [enabled, setEnabled] = useState(true);
  const [mine, setMine] = useState([]);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [big, setBig] = useState(null);
  const input = useRef(null);

  async function load() {
    try {
      const res = await fetch("/api/photos", { cache: "no-store" });
      const data = await res.json();
      if (res.ok) { setPhotos(data.photos); setEnabled(data.enabled); }
    } catch {}
  }
  useEffect(() => {
    try { setMine(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch {}
    load();
  }, []);

  async function onPick(e) {
    const files = [...e.target.files].slice(0, 10);
    e.target.value = "";
    if (!files.length) return;
    setError("");
    const added = [];
    for (let i = 0; i < files.length; i++) {
      setBusy(`Uploading ${i + 1} of ${files.length}…`);
      try {
        const f = files[i];
        if (!f.type.startsWith("image/")) throw new Error("Photos only, please");
        const body = await shrink(f);
        const ext = body.type === "image/jpeg" ? "jpg" : (f.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
        const res = await upload(`xmas26/photo.${ext}`, body, { access: "public", handleUploadUrl: "/api/photos", contentType: body.type || f.type });
        added.push(res.url);
      } catch (err) { setError(err.message || "Upload failed"); }
    }
    if (added.length) {
      const next = [...mine, ...added];
      setMine(next);
      localStorage.setItem(KEY, JSON.stringify(next));
    }
    setBusy("");
    await load();
  }

  async function remove(url) {
    if (!window.confirm("Remove this photo?")) return;
    await fetch("/api/photos", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url }) });
    setBig(null);
    await load();
  }

  return (
    <section style={{ border: `3px solid ${INK}`, background: "#fffaf0", padding: 20 }}>
      <h2 style={{ ...slab, margin: "0 0 6px", fontSize: 26, color: RED, textAlign: "center" }}>The Photo Wall</h2>
      <p style={{ margin: "0 0 14px", fontSize: 14, lineHeight: 1.5, textAlign: "center" }}>
        Got some good photos from the day? Upload them here and they{"'"}ll show up on this page for everyone to enjoy after the party.
      </p>

      {!enabled && <div style={{ textAlign: "center", fontStyle: "italic", fontSize: 14 }}>The photo wall opens soon.</div>}

      {enabled && (
        <>
          {createElement("input", { ref: input, type: "file", accept: "image/*", multiple: true, onChange: onPick, style: { display: "none" } })}
          <button type="button" disabled={Boolean(busy)} onClick={() => input.current && input.current.click()} style={{ width: "100%", background: GREEN, color: PAPER, border: `3px solid ${INK}`, padding: 14, ...slab, fontSize: 18, cursor: "pointer", minHeight: 48, opacity: busy ? 0.7 : 1 }}>
            {busy || "Add photos"}
          </button>
          {error && <div role="alert" style={{ color: RED, fontWeight: 700, fontSize: 14, marginTop: 8 }}>{error}</div>}

          <div aria-live="polite" style={{ marginTop: 14 }}>
            {photos === null && <div style={{ fontSize: 14, textAlign: "center" }}>Loading photos…</div>}
            {photos && photos.length === 0 && <div style={{ fontSize: 14, textAlign: "center", fontStyle: "italic" }}>No photos yet.</div>}
            {photos && photos.length > 0 && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10 }}>
                {photos.map((p, i) => (
                  <button key={p.url} type="button" onClick={() => setBig(p)} aria-label={`Open photo ${i + 1}`} style={{ padding: 6, background: "#fff", border: `3px solid ${INK}`, boxShadow: `3px 3px 0 ${INK}`, cursor: "pointer", transform: `rotate(${i % 2 ? 1 : -1}deg)` }}>
                    {createElement("img", { src: p.url, alt: "", loading: "lazy", style: { display: "block", width: "100%", aspectRatio: "1 / 1", objectFit: "cover" } })}
                  </button>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {big && (
        <div role="dialog" aria-modal="true" onClick={() => setBig(null)} style={{ position: "fixed", inset: 0, zIndex: 50, background: "rgba(43,33,24,.9)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, padding: 16 }}>
          {createElement("img", { src: big.url, alt: "", style: { maxWidth: "100%", maxHeight: "78vh", border: `4px solid ${PAPER}` } })}
          <div style={{ display: "flex", gap: 10 }} onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setBig(null)} style={{ background: PAPER, border: `3px solid ${INK}`, padding: "10px 18px", fontWeight: 700, minHeight: 44, cursor: "pointer" }}>Close</button>
            {mine.includes(big.url) && <button type="button" onClick={() => remove(big.url)} style={{ background: RED, color: PAPER, border: `3px solid ${INK}`, padding: "10px 18px", fontWeight: 700, minHeight: 44, cursor: "pointer" }}>Remove my photo</button>}
          </div>
        </div>
      )}
    </section>
  );
}
