import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Play, Youtube } from "lucide-react";
import { getLatestYouTubeVideos } from "@/lib/youtube";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Media Center | NUSA DHIPA AgriTech",
  description:
    "Video, edukasi, dan wawasan teknologi pertanian, peternakan, AI, dan smart agriculture dari NUSA DHIPA.",
};

function formatDate(value: string) {
  if (!value) return "";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export default async function MediaCenterPage() {
  let result: Awaited<ReturnType<typeof getLatestYouTubeVideos>> = {
    configured: false,
    channelId: "UCGLM6kqcrZ-qqS0iHFLC2IA",
    videos: [],
  };
  let unavailable = false;

  try {
    result = await getLatestYouTubeVideos();
  } catch {
    unavailable = true;
  }

  return (
    <main className="min-h-screen bg-[#F5F8F2] text-[#17251B]">
      <header className="border-b border-[#E6ECE3] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#174D2A]">
            <ArrowLeft size={17} /> NUSA DHIPA
          </Link>
          <a
            href={`https://www.youtube.com/channel/${result.channelId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#174D2A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#23683A]"
          >
            <Youtube size={17} /> Kunjungi Channel <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      <section className="bg-gradient-to-br from-[#10351F] via-[#174D2A] to-[#23683A] px-5 py-20 text-white md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#B5E86D]">
            <span className="h-2 w-2 rounded-full bg-[#9BD64A]" /> NUSA DHIPA Media
          </div>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
            Wawasan, Inovasi & <span className="text-[#B5E86D]">Teknologi AgriTech.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            Ikuti perkembangan kecerdasan buatan, pertanian presisi, peternakan cerdas,
            IoT, dan transformasi rantai pasok melalui konten video NUSA DHIPA.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#61943D]">Video terbaru</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">Dari Channel NUSA DHIPA</h2>
            <p className="mt-2 text-sm text-[#69766C]">Video publik yang diperbarui otomatis dari YouTube.</p>
          </div>
          <a
            href={`https://www.youtube.com/channel/${result.channelId}/videos`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#174D2A] hover:text-[#61943D]"
          >
            Semua video <ArrowUpRight size={16} />
          </a>
        </div>

        {unavailable ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8 text-sm text-amber-900">
            Video belum dapat dimuat. Periksa konfigurasi YouTube Data API dan coba kembali.
          </div>
        ) : !result.configured ? (
          <div className="rounded-2xl border border-dashed border-[#B9C9B3] bg-white p-10 text-center">
            <Youtube className="mx-auto text-[#174D2A]" size={38} />
            <h3 className="mt-4 text-xl font-bold">Koneksi YouTube belum diaktifkan</h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#69766C]">
              Tambahkan YOUTUBE_API_KEY pada environment server Vercel untuk menampilkan
              video terbaru secara otomatis.
            </p>
          </div>
        ) : result.videos.length === 0 ? (
          <div className="rounded-2xl border border-[#E6ECE3] bg-white p-10 text-center">
            <Youtube className="mx-auto text-[#174D2A]" size={38} />
            <h3 className="mt-4 text-xl font-bold">Belum ada video publik</h3>
            <p className="mt-2 text-sm text-[#69766C]">Video publik channel akan tampil di halaman ini setelah tersedia.</p>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {result.videos.map((video) => (
              <article key={video.id} className="overflow-hidden rounded-2xl border border-[#E6ECE3] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <a
                  href={`https://www.youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-video overflow-hidden bg-[#10351F]"
                  aria-label={`Tonton video: ${video.title}`}
                >
                  {/* YouTube supplies the thumbnail URL for this public video. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={video.thumbnail} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 grid place-items-center bg-black/15 transition group-hover:bg-black/30">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-[#174D2A] shadow-lg">
                      <Play size={23} fill="currentColor" />
                    </span>
                  </span>
                </a>
                <div className="p-5">
                  <p className="text-xs font-semibold text-[#61943D]">{formatDate(video.publishedAt)}</p>
                  <h3 className="mt-2 line-clamp-2 text-lg font-bold leading-7">{video.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#69766C]">{video.description}</p>
                  <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#174D2A]">
                    Tonton di YouTube <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="border-t border-[#E6ECE3] bg-white px-5 py-14 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#61943D]">Kolaborasi & kemitraan</p>
            <h2 className="mt-2 text-2xl font-bold">Punya gagasan untuk masa depan agribisnis?</h2>
            <p className="mt-2 text-sm text-[#69766C]">Mari kembangkan solusi pertanian dan peternakan berbasis teknologi bersama NUSA DHIPA.</p>
          </div>
          <Link href="/#contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#174D2A] px-6 py-3 font-semibold text-white hover:bg-[#23683A]">
            Diskusikan Partnership <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <footer className="bg-[#10351F] px-5 py-7 text-center text-xs text-white/60">
        © {new Date().getFullYear()} NUSA DHIPA. AI for Agriculture & Livestock Transformation.
      </footer>
    </main>
  );
}
