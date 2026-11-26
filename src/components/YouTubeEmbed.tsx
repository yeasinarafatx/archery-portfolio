"use client";

import { useState } from "react";

/** Extracts Google Drive File ID from standard Drive share/preview links. */
export function getGoogleDriveId(url: string): string | null {
  if (!url) return null;
  const m = url.match(
    /(?:drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)|docs\.google\.com\/file\/d\/)([a-zA-Z0-9_-]{20,})/,
  );
  return m ? m[1] : null;
}

/** Extracts the 11-char video id from any common YouTube URL. */
export function getYouTubeId(url: string): string | null {
  if (!url) return null;
  const m = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/,
  );
  return m ? m[1] : null;
}

/** Extracts iframe src if full HTML tag is provided, or returns clean string */
export function cleanVideoUrl(url: string): string {
  if (!url) return "";
  let clean = url.trim();
  const iframeMatch = clean.match(/src=["']([^"']+)["']/i);
  if (iframeMatch) {
    clean = iframeMatch[1];
  }
  return clean;
}

/** Removes Facebook app tracking parameters that disrupt iframe plugins */
export function sanitizeFacebookUrl(url: string): string {
  if (!url) return "";
  try {
    if (/facebook\.com\/plugins\/video\.php/i.test(url)) {
      return url;
    }
    const parsed = new URL(url);
    const trackingParams = [
      "mibextid",
      "rdid",
      "sfnsn",
      "ref",
      "ref_src",
      "fbclid",
      "__cft__[0]",
      "__tn__",
    ];
    for (const p of trackingParams) {
      parsed.searchParams.delete(p);
    }
    return parsed.toString();
  } catch {
    return url;
  }
}

/** Builds official Facebook video plugin embed URL */
export function getFacebookEmbedUrl(rawUrl: string): string {
  const clean = cleanVideoUrl(rawUrl);
  if (!clean) return "";

  if (/facebook\.com\/plugins\/video\.php/i.test(clean)) {
    try {
      const urlObj = new URL(clean, "https://www.facebook.com");
      urlObj.searchParams.set("autoplay", "true");
      urlObj.searchParams.set("show_text", "0");
      urlObj.searchParams.set("allowfullscreen", "true");
      return urlObj.toString();
    } catch {
      return clean;
    }
  }

  const sanitized = sanitizeFacebookUrl(clean);
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
    sanitized
  )}&show_text=0&autoplay=true`;
}

/** Checks if a URL is from Facebook */
export function isFacebookVideo(url: string): boolean {
  if (!url) return false;
  return /facebook\.com|fb\.watch/i.test(url);
}

/** Checks if URL is a direct MP4/video link */
export function isDirectVideo(url: string): boolean {
  if (!url) return false;
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
}

/** Checks if a URL is a YouTube Short */
export function isYouTubeShort(url: string): boolean {
  if (!url) return false;
  return /youtube\.com\/shorts\//i.test(url);
}

/**
 * Click/Tap-to-load Ultra-Sharp 1080p Video Player.
 * Supports:
 * - Facebook Videos & Reels (Official click-and-play embed)
 * - Google Drive shared video links (direct 1080p embedded preview player)
 * - YouTube (1080p maxresdefault thumbnails with automatic fallback chain)
 * - Direct MP4 / WebM video files
 * Cinematic ambient backdrop and glassmorphic badges eliminate pixelation.
 */
export function YouTubeEmbed({
  url,
  title,
  className = "",
  poster,
}: {
  url: string;
  title: string;
  className?: string;
  poster?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const cleanUrl = cleanVideoUrl(url);
  const ytId = getYouTubeId(cleanUrl);
  const driveId = getGoogleDriveId(cleanUrl);
  const isFb = isFacebookVideo(cleanUrl);
  const isDirect = isDirectVideo(cleanUrl);
  const isShort = isYouTubeShort(cleanUrl);

  if (!cleanUrl) {
    return (
      <div
        className={`group relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl transition hover:border-accent/40 ${className}`}
      >
        {/* Subtle studio backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/10 via-surface to-background opacity-60" />
        <div className="relative z-10 text-center p-6 space-y-3">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-line bg-surface-2 text-muted shadow-inner transition group-hover:border-accent group-hover:text-accent">
            <PlayIcon />
          </div>
          <div>
            <span className="inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
              1080p Production
            </span>
            <p className="mt-2 text-base font-semibold text-foreground">
              {title || "Shooting Footage / Video Resume"}
            </p>
            <p className="text-xs text-muted">Add Facebook, YouTube, or Google Drive link in Admin</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`group relative aspect-video overflow-hidden rounded-2xl border border-line bg-black shadow-[0_20px_50px_rgba(0,0,0,0.7)] transition duration-300 hover:border-line/80 ${className}`}
    >
      {playing ? (
        driveId ? (
          <iframe
            className="absolute inset-0 h-full w-full border-0"
            src={`https://drive.google.com/file/d/${driveId}/preview`}
            title={title}
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        ) : ytId ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&vq=hd1080`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : isFb ? (
          <div className="relative h-full w-full bg-black">
            <iframe
              className="absolute inset-0 h-full w-full border-0"
              src={getFacebookEmbedUrl(cleanUrl)}
              title={title}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen"
              allowFullScreen
            />
            {/* Quick direct button in corner in case browser blocks third-party iframes */}
            <a
              href={cleanUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open video on Facebook"
              className="absolute bottom-2.5 right-2.5 z-10 flex items-center gap-1.5 rounded-md border border-white/10 bg-black/85 px-2.5 py-1 font-mono text-[10px] font-medium text-white/90 backdrop-blur hover:bg-[#1877f2] hover:text-white transition shadow-md"
              title="Watch on Facebook"
            >
              <FacebookSmallIcon />
              <span>Facebook ↗</span>
            </a>
          </div>
        ) : isDirect ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={cleanUrl}
            controls
            autoPlay
            playsInline
          />
        ) : (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={cleanUrl}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video in 1080p HD: ${title}`}
          className="group absolute inset-0 flex h-full w-full items-center justify-center bg-black transition duration-300"
        >
          {poster ? (
            <CustomThumbnail
              poster={poster}
              title={title}
              isFb={isFb}
              isDrive={Boolean(driveId)}
            />
          ) : ytId ? (
            <HdYouTubeThumbnail ytId={ytId} title={title} isShort={isShort} />
          ) : driveId ? (
            <HdDriveThumbnail driveId={driveId} title={title} />
          ) : isFb ? (
            <FacebookVideoThumbnail title={title} />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-surface via-surface-2 to-line">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                Video
              </span>
            </div>
          )}

          {/* Sleek Cinematic Play Button */}
          <div className="relative z-20 flex flex-col items-center gap-2.5 transition duration-300 group-hover:scale-105">
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-accent text-black shadow-[0_0_25px_rgba(255,90,54,0.5)] transition duration-300 group-hover:bg-white group-hover:shadow-[0_0_35px_rgba(255,255,255,0.7)] sm:h-16 sm:w-16">
              <span className="absolute -inset-2 rounded-full border border-accent/40 animate-ping opacity-60" />
              <PlayIcon />
            </span>
            <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/80 px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-white backdrop-blur-md shadow-lg sm:px-3.5 sm:py-1 sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <span>Tap to Play HD</span>
            </div>
          </div>
        </button>
      )}
    </div>
  );
}

/**
 * 1080p Ultra-Sharp YouTube Thumbnail with intelligent multi-tier resolution fallback:
 * 1. maxresdefault (1920x1080 / 1280x720) - crystal sharp
 * 2. sddefault (640x480) - good quality
 * 3. hqdefault (480x360) - safe fallback
 */
function HdYouTubeThumbnail({
  ytId,
  title,
  isShort,
}: {
  ytId: string;
  title: string;
  isShort: boolean;
}) {
  const [src, setSrc] = useState(`https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg`);
  const [hasError, setHasError] = useState(false);

  const handleFallback = () => {
    if (src.includes("maxresdefault")) {
      setSrc(`https://i.ytimg.com/vi/${ytId}/sddefault.jpg`);
    } else if (src.includes("sddefault")) {
      setSrc(`https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`);
    } else {
      setHasError(true);
    }
  };

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {/* Ambient background glow: expands colors to the edges */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover blur-2xl scale-125 opacity-35 transition duration-700"
      />

      {/* Main Sharp HD Image */}
      {!hasError && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={src}
          alt={title}
          loading="lazy"
          decoding="async"
          onError={handleFallback}
          className={`h-full w-full transition duration-500 group-hover:scale-[1.03] ${
            isShort
              ? "object-cover object-top sm:object-center brightness-105"
              : "object-cover brightness-100"
          }`}
          style={{
            imageRendering: "-webkit-optimize-contrast",
          }}
        />
      )}

      {/* Cinematic Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35 pointer-events-none" />

      {/* 1080p HD Badge on top right */}
      <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5 rounded-md border border-white/20 bg-black/80 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md shadow-md">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        <span>1080p HD</span>
      </div>

      {isShort && (
        <div className="absolute top-3.5 left-3.5 z-10 rounded-md border border-white/15 bg-black/70 px-2.5 py-0.5 font-mono text-[10px] font-medium text-white/80 backdrop-blur-md">
          Short / High-FPS
        </div>
      )}
    </div>
  );
}

/**
 * 1080p Google Drive Thumbnail & Ambient Display
 */
function HdDriveThumbnail({ driveId, title }: { driveId: string; title: string }) {
  const [error, setError] = useState(false);
  const src = `https://drive.google.com/thumbnail?id=${driveId}&sz=w1920`;

  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-tr from-[#050608] via-[#0b101d] to-[#121620]">
      {!error && (
        <>
          {/* Ambient Glow */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover blur-2xl scale-125 opacity-40 transition duration-700"
          />
          {/* Sharp 1080p Image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={title}
            loading="lazy"
            decoding="async"
            onError={() => setError(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            style={{ imageRendering: "-webkit-optimize-contrast" }}
          />
        </>
      )}

      {/* Cinematic Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 pointer-events-none" />

      {/* Badges */}
      <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5 rounded-md border border-white/20 bg-black/80 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md shadow-md">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        <span>1080p HD</span>
      </div>

      <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5 rounded-md border border-accent/40 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent backdrop-blur-md">
        <DriveLogoIcon />
        <span>Drive Stream</span>
      </div>
    </div>
  );
}

export const VideoPlayer = YouTubeEmbed;

function PlayIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function DriveLogoIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M7.71 3.5L1.15 15l3.43 6l6.55-11.5L7.71 3.5zm3.43 0l6.55 11.5h6.86L18 3.5H11.14zM4.57 21h13.72l3.43-6H8L4.57 21z" />
    </svg>
  );
}

function CustomThumbnail({
  poster,
  title,
  isFb,
  isDrive,
}: {
  poster: string;
  title: string;
  isFb: boolean;
  isDrive: boolean;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover blur-2xl scale-125 opacity-35"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt={title}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover brightness-100 transition duration-500 group-hover:scale-[1.03]"
        style={{ imageRendering: "-webkit-optimize-contrast" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35 pointer-events-none" />
      <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5 rounded-md border border-white/20 bg-black/80 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md shadow-md">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        <span>1080p HD</span>
      </div>
      {isFb && (
        <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5 rounded-md border border-[#1877f2]/40 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#1877f2] backdrop-blur-md">
          <FacebookSmallIcon />
          <span>Facebook</span>
        </div>
      )}
      {isDrive && (
        <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5 rounded-md border border-accent/40 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent backdrop-blur-md">
          <DriveLogoIcon />
          <span>Drive</span>
        </div>
      )}
    </div>
  );
}

function FacebookVideoThumbnail({ title }: { title: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-tr from-[#050914] via-[#0a1226] to-[#0f1d3d] flex items-center justify-center">
      {/* Subtle Facebook blue glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(24,119,242,0.28)_0%,_transparent_75%)]" />
      {/* Decorative dot matrix */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#1877f2_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5 rounded-md border border-[#1877f2]/50 bg-black/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#1877f2] backdrop-blur-md shadow-sm">
        <FacebookSmallIcon />
        <span>Facebook Video</span>
      </div>
      <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5 rounded-md border border-white/20 bg-black/80 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md shadow-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#1877f2] animate-pulse" />
        <span>Click &amp; Play</span>
      </div>
      <div className="absolute inset-x-4 bottom-3.5 text-center z-10">
        <p className="text-xs text-white/90 font-medium truncate drop-shadow-md">{title}</p>
      </div>
    </div>
  );
}

function FacebookSmallIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}
