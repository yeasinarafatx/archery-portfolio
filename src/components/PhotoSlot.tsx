import type { Photo } from "@/lib/content";

/** Shows the photo, or a styled target-ring placeholder until one is uploaded. */
export function PhotoSlot({
  photo,
  className = "",
  priority = false,
}: {
  photo: Photo;
  className?: string;
  priority?: boolean;
}) {
  if (photo.src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photo.src}
        alt={photo.alt}
        loading={priority ? "eager" : "lazy"}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-surface-2 ${className}`}
      role="img"
      aria-label={photo.alt}
    >
      <TargetRings className="absolute h-[140%] w-[140%] text-line" />
      <span className="relative text-xs uppercase tracking-[0.25em] text-muted">
        Photo
      </span>
    </div>
  );
}

export function TargetRings({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden>
      {[95, 78, 61, 44, 27, 10].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} stroke="currentColor" strokeWidth="1" />
      ))}
    </svg>
  );
}
