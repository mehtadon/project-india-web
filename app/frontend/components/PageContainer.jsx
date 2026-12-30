// The width and outer spacing of a page. `wide` is for pages with columns.
export default function PageContainer({ wide = false, children }) {
  return <div className={`mx-auto px-4 py-10 sm:px-6 sm:py-16 ${wide ? "max-w-5xl" : "max-w-3xl"}`}>{children}</div>;
}
