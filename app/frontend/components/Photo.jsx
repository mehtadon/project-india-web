// A picture across the full width. `alt` says what it shows, or is empty for decoration.
export default function Photo({ src, alt }) {
  return <img src={src} alt={alt} loading="lazy" className="mb-8 w-full rounded-lg" />;
}
