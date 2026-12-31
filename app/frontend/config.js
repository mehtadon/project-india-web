// The Election Commission's own voter website and its ECINET app, where people apply themselves.
// They are the only other sites the voting guide links to.
export const VOTER_PORTAL_URL = "https://voters.eci.gov.in";
export const ECINET_ANDROID_URL = "https://play.google.com/store/apps/details?id=in.gov.eci.app";
export const ECINET_IPHONE_URL = "https://apps.apple.com/in/app/ecinet/id6745955212";

// Blank forms to print: Form 8 to shift a registration, Form 6 to register as a new voter.
export const BLANK_FORM_URLS = { shift: "/form-8.pdf", new: "/form-6.pdf" };

export const NAV_LINKS = [
  { label: "nav.plan", path: "/#plan" },
  { label: "nav.shift", path: "/shift-your-vote" },
  { label: "nav.ideas", path: "/ideas" },
  { label: "nav.events", path: "/events" },
  { label: "nav.thoughts", path: "/thoughts" },
];

export const SOCIAL_LINKS = [
  { label: "Reddit", href: "https://www.reddit.com/r/TheProjectIndia/" },
  { label: "Twitter", href: "https://x.com/projectindia_" },
  { label: "YouTube", href: "https://www.youtube.com/@projectindia_civic" },
  { label: "Instagram", href: "https://www.instagram.com/projectindia_civic" },
];
