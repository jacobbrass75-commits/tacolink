import { NextResponse, type NextRequest } from "next/server";
import { hasGooglePlacesConfig, serverEnv } from "@/lib/env";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get("name");

  if (!name || !hasGooglePlacesConfig) {
    return new NextResponse(null, { status: 404 });
  }

  const url = new URL(`https://places.googleapis.com/v1/${name}/media`);
  url.searchParams.set("maxWidthPx", "900");
  url.searchParams.set("maxHeightPx", "600");
  url.searchParams.set("key", serverEnv.GOOGLE_PLACES_API_KEY!);

  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    return new NextResponse(null, { status: response.status });
  }

  const contentType = response.headers.get("content-type") ?? "image/jpeg";
  return new NextResponse(await response.arrayBuffer(), {
    headers: {
      "content-type": contentType,
      "cache-control": "private, no-store",
    },
  });
}
