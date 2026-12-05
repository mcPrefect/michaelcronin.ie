import { NextResponse } from "next/server";
import { createClient } from "redis";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Shared sign-up list. Stored in Redis (Upstash via Vercel Marketplace) when REDIS_URL
// exists; otherwise falls back to in-memory storage so local dev still works.
const REDIS_URL = process.env.REDIS_URL;
const KEY = "xmas26:dishes";
const MAX_ENTRIES = 60;
const CATEGORIES = ["side", "dessert", "drink", "other"];

const mem = (globalThis.__xmasDishes ??= new Map());

function getClient() {
  if (!globalThis.__xmasRedis) {
    const client = createClient({ url: REDIS_URL, socket: { connectTimeout: 5000 } });
    client.on("error", () => {});
    globalThis.__xmasRedis = client.connect().then(() => client).catch((e) => {
      globalThis.__xmasRedis = null;
      throw e;
    });
  }
  return globalThis.__xmasRedis;
}

async function listDishes() {
  let items;
  if (REDIS_URL) {
    const all = await (await getClient()).hGetAll(KEY);
    items = [];
    for (const v of Object.values(all || {})) {
      try { items.push(JSON.parse(v)); } catch {}
    }
  } else {
    items = [...mem.values()];
  }
  return items.sort((a, b) => a.createdAt - b.createdAt);
}

const clean = (v, max) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);

export async function GET() {
  try {
    return NextResponse.json({ dishes: await listDishes(), shared: Boolean(REDIS_URL) });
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
    if (REDIS_URL) await (await getClient()).hSet(KEY, entry.id, JSON.stringify(entry));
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
    if (REDIS_URL) await (await getClient()).hDel(KEY, id);
    else mem.delete(id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not remove" }, { status: 500 });
  }
}
