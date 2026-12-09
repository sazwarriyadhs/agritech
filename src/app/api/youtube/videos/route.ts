import { NextResponse } from "next/server";
import { getLatestYouTubeVideos } from "@/lib/youtube";

export const revalidate = 3600;

export async function GET() {
  try {
    const data = await getLatestYouTubeVideos();
    return NextResponse.json(data, {
      headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
    });
  } catch (error) {
    console.error("YouTube videos API error:", error);
    return NextResponse.json(
      { error: "Data video belum dapat dimuat. Silakan coba kembali." },
      { status: 502 },
    );
  }
}
