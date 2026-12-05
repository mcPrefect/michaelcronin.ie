import { NextResponse } from "next/server";

// Shared sign-up list. Stored in Upstash Redis (Vercel Marketplace) when its env
// vars exist; otherwise falls back to in-memory storage so local dev still works.
const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const KEY = "xmas26:dishes";
const MAX_ENTRIES = 60;
const CATEGORIES = ["side", "dessert", "drink", "other"];

const mem = (globalThis.__xmasDishes ??= new Map());

async function redis(...command) {
  const res = await fetch(URL_, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis error ${res.status}`);
  return (await res.json()).result;
}

async function listDishes() {
  let items;
  if (URL_ && TOKEN) {
    const flat = (await redis("HGETALL", KEY)) || [];
    items = [];
    for (let i = 1; i < flat.length; i += 2) {
      try { items.push(JSON.parse(flat[i])); } catch {}
    }
  } else {
    items = [...mem.values()];
  }
  return items.sort((a, b) => a.createdAt - b.createdAt);
}

const clean = (v, max) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);

export async function GET() {
  try {
    return NextResponse.json({ dishes: await listDishes(), shared: Boolean(URL_ && TOKEN) });
  } catch {
    return NextResponse.json({ error: "Could not load the list" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = clean(body.name, 40);
    const dish = clean(body.dish, 70);
    const category = CATEGORIES.includes(body.category) ? body.category : "other";
    if (!name || !dish) {
      return NextResponse.json({ error: "Add your name and what you're making" }, { status: 400 });
    }
    if ((await listDishes()).length >= MAX_ENTRIES) {
      return NextResponse.json({ error: "The list is full" }, { status: 400 });
    }
    const entry = { id: crypto.randomUUID(), name, dish, category, createdAt: Date.now() };
    if (URL_ && TOKEN) await redis("HSET", KEY, entry.id, JSON.stringify(entry));
    else mem.set(entry.id, entry);
    return NextResponse.json({ dish: entry });
  } catch {
    return NextResponse.json({ error: "Could not save" }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { id } = await request.json();
    if (!id || typeof id !== "string") return NextResponse.json({ error: "Bad id" }, { status: 400 });
    if (URL_ && TOKEN) await redis("HDEL", KEY, id);
    else mem.delete(id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not remove" }, { status: 500 });
  }
}
