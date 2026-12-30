// Every icon in the app. Add new ones here, and don't install an icon package.
// Line icons are drawn on a 24 by 24 grid with a 1.75 stroke.
const lines = {
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></>,
  "arrow-right": <path d="M5 12h14M13 6l6 6-6 6" />,
  "arrow-left": <path d="M19 12H5M11 6l-6 6 6 6" />,
  external: <path d="M7 17L17 7M9 7h8v8" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  "check-circle": <><circle cx="12" cy="12" r="9" /><path d="M8 12.3l2.7 2.7L16 9.7" /></>,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  menu: <path d="M4 8h16M4 16h16" />,
  "chevron-down": <path d="M6 9l6 6 6-6" />,
  "chevron-right": <path d="M9 6l6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
  down: <path d="M12 5v14M6 13l6 6 6-6" />,
  image: <><rect x="3.5" y="4.5" width="17" height="15" rx="2.5" /><circle cx="9" cy="10" r="1.8" /><path d="M20.5 16l-5-5-9 8.5" /></>,
  file: <><path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5z" /><path d="M14 3.5v5h5" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" /></>,
  calendar: <><rect x="4" y="5.5" width="16" height="15" rx="2" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" /></>,
  pin: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  users: <><circle cx="9" cy="8.5" r="3.2" /><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0" /><path d="M15.5 5.6a3.2 3.2 0 0 1 0 5.8M17.5 14.6a5.5 5.5 0 0 1 3 4.9" /></>,
  comment: <path d="M20 12a7.5 7.5 0 0 1-11 6.6L4.5 20l1.3-4A7.5 7.5 0 1 1 20 12z" />,
  flag: <path d="M5.5 21V4.5M5.5 4.5h11l-2 4 2 4h-11" />,
  share: <><circle cx="17.5" cy="6" r="2.5" /><circle cx="6.5" cy="12" r="2.5" /><circle cx="17.5" cy="18" r="2.5" /><path d="M8.7 10.8l6.6-3.6M8.7 13.2l6.6 3.6" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" /></>,
  moon: <path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5.5M12 7.6v.1" /></>,
  alert: <><path d="M12 3.8l9 15.7H3z" /><path d="M12 10v4.2M12 17.1v.1" /></>,
  error: <><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.4v.1" /></>,
  user: <><circle cx="12" cy="8.5" r="3.8" /><path d="M4.5 20a7.5 7.5 0 0 1 15 0" /></>,
  trash: <path d="M4.5 7h15M10 4h4M6.5 7l.9 12.2a1.5 1.5 0 0 0 1.5 1.3h6.2a1.5 1.5 0 0 0 1.5-1.3L17.5 7" />,
  pencil: <path d="M15.5 5.5l3 3L8.5 18.5l-4 1 1-4z" />,
  printer: <><path d="M7 9V4h10v5" /><rect x="4" y="9" width="16" height="8" rx="2" /><path d="M7 14h10v6H7z" /></>,
  phone: <path d="M6.5 3.5h3l1.5 4.5-2 1.3a11 11 0 0 0 5.7 5.7l1.3-2 4.5 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />,
  mail: <><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="M4 7l8 6 8-6" /></>,
  shield: <path d="M12 3.5l7 2.8v5.2c0 4.3-3 7.8-7 9-4-1.2-7-4.7-7-9V6.3z" />,
  link: <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />,
  upload: <path d="M12 15V4M7 8.5L12 4l5 4.5M5 15v3.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V15" />,
  screen: <><rect x="3.5" y="4.5" width="17" height="12" rx="2" /><path d="M8 20h8M12 16.5V20" /></>,
};

// Filled logos of the sites we link to.
const logos = {
  Reddit: "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm6.066 13.06c.08.387.08.793 0 1.18a2.278 2.278 0 0 1-.895 1.378c-.328.246-.71.413-1.116.486-.1.626-.476 1.19-1.02 1.584A5.904 5.904 0 0 1 12 18.66a5.904 5.904 0 0 1-3.035-.972 2.537 2.537 0 0 1-1.02-1.584 2.385 2.385 0 0 1-1.116-.486A2.278 2.278 0 0 1 5.934 14.24a2.194 2.194 0 0 1 .453-2.378 2.212 2.212 0 0 1 1.58-.656c.59 0 1.156.234 1.573.654a6.076 6.076 0 0 1 2.46-.518c0-.001.833-3.942.833-3.942a.416.416 0 0 1 .494-.327l2.768.63a1.5 1.5 0 1 1-.156.714l-2.468-.563-.722 3.426a6.049 6.049 0 0 1 2.39.518 2.21 2.21 0 0 1 3.36 1.263zM9.5 14.25a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5zm5 0a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5zm-4.456 2.116a3.87 3.87 0 0 0 1.956.509 3.87 3.87 0 0 0 1.956-.509.325.325 0 0 0-.325-.563 3.224 3.224 0 0 1-1.631.422 3.224 3.224 0 0 1-1.631-.422.325.325 0 0 0-.325.563z",
  Twitter: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  YouTube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  Instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
};

const sizes = { xs: "size-3.5 stroke-2", s: "size-4 stroke-[1.75]", m: "size-5 stroke-[1.75]", l: "size-6 stroke-[1.75]", xl: "size-8 stroke-[1.5]" };

// Icons are decoration, so give the link or button around them a label.
export default function Icon({ name, size = "m", className = "" }) {
  if (logos[name]) {
    return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={`${sizes[size]} shrink-0 ${className}`}><path d={logos[name]} /></svg>;
  }
  return (
    <svg
      viewBox="0 0 24 24" aria-hidden="true"
      className={`block shrink-0 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] ${sizes[size]} ${className}`}
    >
      {lines[name]}
    </svg>
  );
}

// The shapes that tell an idea's phase, a manifesto point's progress or a candidate's answer apart,
// always next to the word. Drawn on a 14 by 14 grid.
const ring = <circle cx="7" cy="7" r="5.5" className="fill-none stroke-current stroke-[1.6]" />;
const tick = "fill-none stroke-current stroke-[1.9] [stroke-linecap:round] [stroke-linejoin:round]";
const pies = {
  empty: ring,
  quarter: <>{ring}<path d="M7 7V1.5A5.5 5.5 0 0 1 12.5 7Z" className="fill-current" /></>,
  half: <>{ring}<path d="M7 1.5A5.5 5.5 0 0 1 7 12.5Z" className="fill-current" /></>,
  most: <>{ring}<path d="M7 7V1.5A5.5 5.5 0 1 1 1.5 7Z" className="fill-current" /></>,
  tick: <path d="M3 7.4l2.6 2.6L11 4.5" className={tick} />,
  pause: <path d="M5 3.5v7M9 3.5v7" className={tick} />,
  cross: <path d="M4 4l6 6M10 4l-6 6" className={tick} />,
};

export function Pie({ shape }) {
  return <svg viewBox="0 0 14 14" aria-hidden="true" className="block size-3.5 shrink-0">{pies[shape]}</svg>;
}
