import { useEffect, useState } from "react";
import Icon from "./Icon";

// The sections a reader has scrolled to.
function useCurrent(ids) {
  const [current, setCurrent] = useState(ids[0]);
  const key = ids.join(" ");

  useEffect(() => {
    const sections = key.split(" ").map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setCurrent(visible[0].target.id);
      },
      { rootMargin: "0px 0px -70% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [key]);

  return current;
}

// A long page with a list of its parts beside it, from 1024px wide. On smaller screens the list is left out.
// `items` are { id, label, icon, number, count }, where `id` is the id of a part of `children`.
// `title` goes above the list in small capitals.
export default function SideIndex({ label, title, items, children }) {
  const current = useCurrent(items.map((item) => item.id));
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-[72px]">
      <nav aria-label={label} className="hidden lg:block">
        <div className="sticky top-6">
        {title && <p className="px-3 pb-2 type-over text-fg-3">{title}</p>}
        <ul className="flex flex-col gap-0.5">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={item.id === current ? "true" : undefined}
                className="group flex min-h-10 items-center gap-2.5 rounded-sm px-3 py-2 type-small leading-5 font-medium text-fg-2 no-underline hover:bg-muted hover:text-fg aria-[current]:bg-muted aria-[current]:font-semibold aria-[current]:text-fg"
              >
                {item.icon && <Icon name={item.icon} size="s" />}
                {item.number && <span className="w-4 font-display font-bold tabular-nums text-fg-3 group-aria-[current]:text-ink-text">{item.number}</span>}
                <span className="min-w-0 flex-1">{item.label}</span>
                {item.count > 0 && <span className="rounded-full bg-muted px-2 text-[13px] font-semibold text-fg-2 group-hover:bg-page group-aria-[current]:bg-page">{item.count}</span>}
              </a>
            </li>
          ))}
        </ul>
        </div>
      </nav>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
