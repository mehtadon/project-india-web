// A row of buttons that wraps on small screens.
export default function Actions({ center = false, className = "", children }) {
  return <div className={`flex flex-wrap items-center gap-3 ${center ? "justify-center" : ""} ${className}`}>{children}</div>;
}
