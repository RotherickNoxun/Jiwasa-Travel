import { NextRequest } from "next/server";
import { DRIVE_VIDEOS } from "@/lib/driveMedia";

export const runtime = "edge";

const ALLOWED_VIDEO_IDS = new Set(DRIVE_VIDEOS.map((v) => v.id));
const CHUNK_SIZE = 1_572_864; // 1.5 MB per range chunk for instant start & Vercel Edge safety

export async function GET(
  request: NextRequest,
  context: { params: { id: string } }
) {
  const { id } = context.params;

  if (!id || !ALLOWED_VIDEO_IDS.has(id)) {
    return new Response("Video not found", { status: 404 });
  }

  // Cap open-ended browser range requests (e.g. "bytes=0-") to 1.5 MB chunks
  const incomingRange = request.headers.get("range");
  let upstreamRange = `bytes=0-${CHUNK_SIZE - 1}`;

  if (incomingRange) {
    const match = /^bytes=(\d+)-(\d*)$/i.exec(incomingRange.trim());
    if (match) {
      const start = parseInt(match[1], 10);
      const requestedEnd = match[2] ? parseInt(match[2], 10) : start + CHUNK_SIZE - 1;
      const cappedEnd = Math.min(requestedEnd, start + CHUNK_SIZE - 1);
      upstreamRange = `bytes=${start}-${cappedEnd}`;
    }
  }

  const driveUrl = `https://drive.usercontent.google.com/download?id=${encodeURIComponent(
    id
  )}&export=download&confirm=t`;

  const upstream = await fetch(driveUrl, {
    headers: {
      Range: upstreamRange,
      "User-Agent": "Mozilla/5.0",
    },
    redirect: "follow",
  });

  if (!upstream.ok && upstream.status !== 206) {
    return new Response("Unable to stream video", { status: upstream.status });
  }

  const headers = new Headers();
  headers.set("Content-Type", "video/mp4");
  headers.set("Accept-Ranges", "bytes");
  // Never let CDN cache a 206 partial-range response across different Range requests
  headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
  headers.set("Vary", "Range");

  const contentRange = upstream.headers.get("content-range");
  const contentLength = upstream.headers.get("content-length");
  if (contentRange) headers.set("Content-Range", contentRange);
  if (contentLength) headers.set("Content-Length", contentLength);

  return new Response(upstream.body, {
    status: contentRange ? 206 : upstream.status,
    headers,
  });
}
