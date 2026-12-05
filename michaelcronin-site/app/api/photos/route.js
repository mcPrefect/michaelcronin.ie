import { NextResponse } from "next/server";
import { handleUpload } from "@vercel/blob/client";
import { list, del } from "@vercel/blob";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Photo wall. Photos go straight from the guest's phone to Vercel Blob (public store).
// Needs BLOB_READ_WRITE_TOKEN (added automatically when a Blob store is connected).
const ENABLED = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const PREFIX = "xmas26/";
const MAX_BYTES = 12 * 1024 * 1024;
const MAX_PHOTOS = 200;
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];

async function allPhotos() {
  const out = [];
  let cursor;
  do {
    const r = await list({ prefix: PREFIX, cursor, limit: 1000 });
    out.push(...r.blobs);
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor && out.length < 1000);
  return out.sort((a, b) => new Date(a.uploadedAt) - new Date(b.uploadedAt));
}

export async function GET() {
  if (!ENABLED) return NextResponse.json({ enabled: false, photos: [] });
  try {
    const photos = (await allPhotos()).map((b) => ({ url: b.url, pathname: b.pathname, uploadedAt: b.uploadedAt }));
    return NextResponse.json({ enabled: true, photos });
  } catch {
    return NextResponse.json({ error: "Could not load photos" }, { status: 500 });
  }
}

// Client upload handshake: issues a short-lived token for one image upload.
export async function POST(request) {
  if (!ENABLED) return NextResponse.json({ error: "Photo wall isn't set up yet" }, { status: 503 });
  try {
    const body = await request.json();
    const json = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!pathname.startsWith(PREFIX)) throw new Error("Bad path");
        if ((await allPhotos()).length >= MAX_PHOTOS) throw new Error("The photo wall is full");
        return { allowedContentTypes: TYPES, maximumSizeInBytes: MAX_BYTES, addRandomSuffix: true };
      },
    });
    return NextResponse.json(json);
  } catch (e) {
    return NextResponse.json({ error: e.message || "Upload failed" }, { status: 400 });
  }
}

export async function DELETE(request) {
  if (!ENABLED) return NextResponse.json({ error: "Not set up" }, { status: 503 });
  try {
    const { url } = await request.json();
    if (!url || typeof url !== "string") return NextResponse.json({ error: "Bad url" }, { status: 400 });
    const known = (await allPhotos()).some((b) => b.url === url);
    if (!known) return NextResponse.json({ error: "Not found" }, { status: 404 });
    await del(url);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not remove" }, { status: 500 });
  }
}
