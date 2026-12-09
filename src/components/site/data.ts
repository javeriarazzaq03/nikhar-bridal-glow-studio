export const WHATSAPP = "923456293535";
export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
  { href: "#contact", label: "Contact" },
];

export const EVENT_TYPES = [
  "Barat", "Walima", "Nikkah", "Mehndi", "Party Makeup", "Hair Appointment", "Skin Treatment",
] as const;
