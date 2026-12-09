const YOUTUBE_API_BASE = "https://www.googleapis.com/youtube/v3";
const DEFAULT_CHANNEL_ID = "UCGLM6kqcrZ-qqS0iHFLC2IA";

export type YouTubeVideo = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  channelTitle: string;
  viewCount?: string;
  duration?: string;
};

type YouTubeApiResponse<T> = {
  items?: T[];
  error?: { message?: string };
};

async function youtubeFetch<T>(path: string): Promise<T> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) throw new Error("YouTube API belum dikonfigurasi.");

  const separator = path.includes("?") ? "&" : "?";
  const response = await fetch(
    `${YOUTUBE_API_BASE}/${path}${separator}key=${encodeURIComponent(apiKey)}`,
    { next: { revalidate: 3600 } },
  );

  if (!response.ok) {
    const payload = (await response.json().catch(() => ({}))) as YouTubeApiResponse<never>;
    throw new Error(payload.error?.message || "Gagal mengambil data YouTube.");
  }

  return (await response.json()) as T;
}

export async function getLatestYouTubeVideos(): Promise<{
  configured: boolean;
  channelId: string;
  videos: YouTubeVideo[];
}> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const channelId = process.env.YOUTUBE_CHANNEL_ID || DEFAULT_CHANNEL_ID;

  if (!apiKey) return { configured: false, channelId, videos: [] };

  const channelQuery = new URLSearchParams({
    part: "contentDetails,snippet",
    id: channelId,
    maxResults: "1",
  });
  const channelData = await youtubeFetch<
    YouTubeApiResponse<{
      contentDetails?: { relatedPlaylists?: { uploads?: string } };
      snippet?: { title?: string };
    }>
  >(`channels?${channelQuery.toString()}`);

  const uploadsPlaylistId =
    channelData.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
  if (!uploadsPlaylistId) {
    return { configured: true, channelId, videos: [] };
  }

  const playlistQuery = new URLSearchParams({
    part: "contentDetails",
    playlistId: uploadsPlaylistId,
    maxResults: "12",
  });
  const playlistData = await youtubeFetch<
    YouTubeApiResponse<{ contentDetails?: { videoId?: string } }>
  >(`playlistItems?${playlistQuery.toString()}`);

  const videoIds = (playlistData.items || [])
    .map((item) => item.contentDetails?.videoId)
    .filter((id): id is string => Boolean(id));

  if (videoIds.length === 0) return { configured: true, channelId, videos: [] };

  const videosQuery = new URLSearchParams({
    part: "snippet,statistics,contentDetails",
    id: videoIds.join(","),
    maxResults: "12",
  });
  const videosData = await youtubeFetch<
    YouTubeApiResponse<{
      id: string;
      snippet?: {
        title?: string;
        description?: string;
        publishedAt?: string;
        channelTitle?: string;
        thumbnails?: {
          maxres?: { url?: string };
          high?: { url?: string };
          medium?: { url?: string };
        };
      };
      statistics?: { viewCount?: string };
      contentDetails?: { duration?: string };
    }>
  >(`videos?${videosQuery.toString()}`);

  const videoById = new Map((videosData.items || []).map((video) => [video.id, video]));
  const videos = videoIds.flatMap((id) => {
    const video = videoById.get(id);
    if (!video) return [];
    return [{
    id: video.id,
    title: video.snippet?.title || "Video NUSA DHIPA",
    description: video.snippet?.description || "",
    thumbnail:
      video.snippet?.thumbnails?.maxres?.url ||
      video.snippet?.thumbnails?.high?.url ||
      video.snippet?.thumbnails?.medium?.url ||
      `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
    publishedAt: video.snippet?.publishedAt || "",
    channelTitle: video.snippet?.channelTitle || "NUSA DHIPA",
    viewCount: video.statistics?.viewCount,
    duration: video.contentDetails?.duration,
    }];
  });

  return { configured: true, channelId, videos };
}
