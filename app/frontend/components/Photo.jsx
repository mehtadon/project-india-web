const ratios = { wide: "aspect-video", photo: "aspect-[4/3]", free: "" };

// A picture people uploaded, or a post's picture. `alt` says what it shows, or is empty for decoration.
export default function Photo({ src, alt, ratio = "wide", className = "" }) {
  return <img src={src} alt={alt} loading="lazy" className={`block max-h-[70vh] w-full rounded-md bg-muted object-cover ${ratios[ratio]} ${className}`} />;
}
