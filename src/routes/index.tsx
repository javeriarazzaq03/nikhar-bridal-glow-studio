import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Star, Menu, X, MessageCircle, Sparkles, Users, Gem, Crown, Heart, Award, MapPin, Phone, Mail, Clock, Instagram, Facebook, CalendarHeart, Wallet, Sun,
} from "lucide-react";
import hero from "../assets/hero.jpg";
import barat from "../assets/barat.jpg";
import walima from "../assets/walima.jpg";
import nikkah from "../assets/nikkah.jpg";
import mehndi from "../assets/mehndi.jpg";
import hair from "../assets/hair.jpg";
import skin from "../assets/skin.jpg";
import before from "../assets/before.jpg";
import after from "../assets/after.jpg";
import product from "../assets/product.jpg";
import { Reveal, Eyebrow } from "../components/site/Reveal";
import { BeforeAfter } from "../components/site/BeforeAfter";
import { BookingForm } from "../components/site/BookingForm";
import { NAV, waLink } from "../components/site/data";

const DESC = "Luxury bridal & party makeup, premium hair studio, skincare and aesthetic clinic in Sheikhupura. Trusted since 1995 — 4.7★ from 566+ Google reviews.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nikhar Salon & Studio | Bridal Makeup, Hair & Skincare — Sheikhupura" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Nikhar Salon & Studio — Bridal Beauty Since 1995" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const btnGold = "rounded-full inline-flex items-center justify-center gap-2 bg-gold-gradient px-8 py-4 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-all hover:opacity-90";
const btnGhost = "rounded-full inline-flex items-center justify-center gap-2 border border-gold/60 px-8 py-4 text-xs uppercase tracking-[0.14em] text-ink-foreground transition-colors hover:bg-gold/15";

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink-foreground/10 bg-ink">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="leading-none text-ink-foreground">
          <span className="font-display text-2xl tracking-wide">Nikhar</span>
          <span className="ml-2 text-[10px] uppercase tracking-[0.14em] text-gold">Salon & Studio</span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-[11px] uppercase tracking-[0.14em] text-ink-foreground/80 transition-colors hover:text-gold">{n.label}</a>
          ))}
        </nav>
        <a href="#booking" className="hidden rounded-full bg-gold-gradient px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink lg:inline-block">Book Now</a>
        <button aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="text-ink-foreground lg:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="glass mx-4 mt-2 flex flex-col p-6 lg:hidden">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-gold/15 py-3 font-display text-2xl text-ink-foreground">{n.label}</a>
          ))}
          <a href="#booking" onClick={() => setOpen(false)} className={`${btnGold} mt-6`}>Book Appointment</a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const badges = ["4.7/5 Google Rating", "566+ Reviews", "37K+ Instagram Followers", "30+ Years Experience"];
  return (
    <section id="top" className="relative flex min-h-screen items-end overflow-hidden bg-ink pb-16 sm:items-center sm:pb-0">
      <img src={hero} alt="Bride with luxury bridal makeup by Nikhar Salon & Studio" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[70%_center]" />
      <div className="absolute inset-0 bg-linear-to-r from-ink/90 via-ink/40 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-transparent to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pt-32">
        <p className="animate-rise mb-6 text-[11px] uppercase tracking-[0.14em] text-gold">Est. 1995 · Sheikhupura</p>
        <h1 className="animate-rise font-display text-5xl leading-tight font-normal text-ink-foreground sm:text-7xl" style={{ animationDelay: "120ms" }}>
          Nikhar Salon<br />& Studio
        </h1>
        <p className="animate-rise mt-6 max-w-xl text-sm uppercase tracking-[0.14em] text-ink-foreground/75" style={{ animationDelay: "240ms" }}>
          Bridal & Party Makeup | Hair | Skincare | Aesthetic Clinic
        </p>
        <p className="animate-rise mt-6 font-display text-2xl text-gold-soft" style={{ animationDelay: "320ms" }}>
          “Three decades of beauty excellence since 1995”
        </p>
        <div className="animate-rise mt-10 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: "420ms" }}>
          <a href="#booking" className={btnGold}><CalendarHeart className="h-4 w-4" /> Book Appointment</a>
          <a href="#portfolio" className={btnGhost}>Explore Bridal Looks</a>
        </div>
        <p className="animate-rise mt-12 text-sm text-ink-foreground/70" style={{ animationDelay: "520ms" }}>
          {badges.join("  ·  ")}
        </p>
      </div>
    </section>
  );
}

function About() {
  const stats = [["30+", "Years Experience"], ["566+", "Google Reviews"], ["37K+", "Instagram Followers"], ["7 Days", "Open Weekly"]];
  return (
    <section id="about" className="mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-2 lg:items-center">
      <Reveal className="relative">
        <img src={nikkah} alt="Nikkah bridal look" loading="lazy" className="aspect-[4/5] w-full object-cover" />
        <div className="absolute -right-4 -bottom-6 hidden bg-ink p-8 text-ink-foreground sm:block">
          <p className="font-display text-6xl text-gold">1995</p>
          <p className="text-[10px] uppercase tracking-[0.14em]">Established</p>
        </div>
      </Reveal>
      <Reveal delay={150}>
        <Eyebrow>Our Story</Eyebrow>
        <h2 className="font-display text-5xl leading-tight sm:text-6xl">Three Decades Of Beauty Excellence</h2>
        <p className="mt-6 text-lg leading-relaxed font-light text-muted-foreground">
          Established in 1995, Nikhar Salon & Studio has built a reputation for professional beauty services, bridal transformations, and personalized customer experiences — becoming one of Sheikhupura's most trusted beauty destinations.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-px bg-border">
          {stats.map(([n, l]) => (
            <div key={l} className="bg-background p-6 transition-all duration-500 hover:bg-secondary">
              <p className="font-display text-5xl text-foreground">{n}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

const SERVICES = [
  { tag: "Makeup Studio", title: "Signature Bridal Makeup", img: barat, items: ["Barat Makeup", "Walima Makeup", "Nikkah Makeup", "Mehndi / Mayoun Makeup", "Party Makeup", "Engagement Makeup"], artists: ["Hurmat Jafri", "Eman Jafri", "Senior Artist Musarat"], cta: "Book Bridal Consultation" },
  { tag: "Hair Services", title: "Premium Hair Studio", img: hair, items: ["Signature Haircuts", "Hair Styling", "Hair Waves", "Bridal Hairdos", "Hair Extensions", "Hair Coloring", "Nanoplastia Treatment", "Keratin Treatment"], cta: "Book Hair Appointment" },
  { tag: "Skincare & Aesthetic Clinic", title: "Skin That Glows Naturally", img: skin, items: ["Customized Facials", "Aesthetic Skin Treatments", "Eyebrow Shaping", "Waxing", "Manicure", "Pedicure"], cta: "Book Skin Consultation" },
];

function Services() {
  return (
    <section id="services" className="bg-ink py-28 text-ink-foreground">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mb-20 max-w-2xl">
          <Eyebrow>Our Services</Eyebrow>
          <h2 className="font-display text-5xl sm:text-6xl">Artistry for every moment</h2>
        </Reveal>
        <div className="space-y-28">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} className={`grid gap-12 lg:grid-cols-2 lg:items-center ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className="group overflow-hidden rounded-2xl">
                <img src={s.img} alt={s.title} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105 lg:aspect-[5/6]" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-gold">0{i + 1} — {s.tag}</p>
                <h3 className="mt-4 font-display text-4xl sm:text-5xl">{s.title}</h3>
                <ul className="mt-8 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 border-b border-gold/15 py-3 font-light text-ink-foreground/85">
                      {it}
                    </li>
                  ))}
                </ul>
                {s.artists && (
                  <div className="mt-8">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-ink-foreground/50">Featured Artists</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {s.artists.map((a) => <span key={a} className="rounded-full border border-ink-foreground/20 px-4 py-2 text-sm">{a}</span>)}
                    </div>
                  </div>
                )}
                <a href="#booking" className={`${btnGold} mt-10`}>{s.cta}</a>
              </div>
            </Reveal>
          ))}
          <Reveal className="grid items-center gap-10 border border-gold/25 p-8 sm:grid-cols-[220px_1fr] sm:p-12">
            <img src={product} alt="SOAPURE Coconut Shampoo" loading="lazy" className="aspect-square w-full object-cover" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-gold">04 — Products</p>
              <h3 className="mt-3 font-display text-4xl">Beauty Products</h3>
              <p className="mt-4 font-display text-2xl text-gold-soft">SOAPURE Coconut Shampoo</p>
              <p className="mt-2 font-light text-ink-foreground/70">Nourishing, gentle care for soft, healthy hair. Available in salon and online.</p>
              <a href={waLink("Hi, I'd like to order SOAPURE Coconut Shampoo.")} target="_blank" rel="noopener noreferrer" className={`${btnGhost} mt-6`}>Order via WhatsApp</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const GALLERY = [
  { img: barat, cat: "Barat", title: "Royal Barat Red" },
  { img: walima, cat: "Walima", title: "Ivory Walima Glow" },
  { img: nikkah, cat: "Nikkah", title: "Blush Nikkah Grace" },
  { img: mehndi, cat: "Mehndi", title: "Golden Mehndi Bloom" },
  { img: hair, cat: "Hair Styling", title: "Floral Bridal Bun" },
  { img: skin, cat: "Skin Treatments", title: "Radiance Facial" },
];
const CATS = ["All Looks", "Barat", "Walima", "Nikkah", "Mehndi", "Hair Styling", "Skin Treatments"];

function Portfolio() {
  const [cat, setCat] = useState("All Looks");
  const shown = GALLERY.filter((g) => cat === "All Looks" || g.cat === cat);
  return (
    <section id="portfolio" className="mx-auto max-w-7xl px-6 py-28">
      <Reveal className="text-center">
        <div className="flex justify-center"><Eyebrow>Portfolio</Eyebrow></div>
        <h2 className="font-display text-5xl sm:text-7xl">Bridal Transformations</h2>
      </Reveal>
      <div className="mt-12 flex flex-wrap justify-center gap-2">
        {CATS.map((c) => (
          <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
            className={`rounded-full px-5 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors ${cat === c ? "bg-ink text-ink-foreground" : "border border-border text-muted-foreground hover:border-gold hover:text-foreground"}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {shown.map((g) => (
          <figure key={g.title} className="group relative animate-rise overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
            <img src={g.img} alt={g.title} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <figcaption className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-ink/85 via-transparent to-transparent p-5 text-ink-foreground transition-all duration-500 [&>span]:translate-y-2 [&>span]:transition-transform [&>span]:duration-500 group-hover:[&>span]:translate-y-0">
              <span className="text-[10px] uppercase tracking-[0.14em] text-gold">{g.cat}</span>
              <span className="font-display text-2xl">{g.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-28 grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <Eyebrow>The Nikhar Touch</Eyebrow>
          <h3 className="font-display text-4xl sm:text-5xl">Drag to see the transformation</h3>
          <p className="mt-6 max-w-md font-light text-muted-foreground">From natural canvas to radiant bride — our artists enhance your features with flawless, long-lasting makeup crafted for every event.</p>
        </Reveal>
        <Reveal delay={150}><BeforeAfter before={before} after={after} /></Reveal>
      </div>
    </section>
  );
}

function Offer() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 text-center text-ink-foreground">
      <img src={walima} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-linear-to-b from-ink/60 to-ink/90" />
      <Reveal className="relative mx-auto max-w-3xl px-6">
        <p className="text-[11px] uppercase tracking-[0.14em] text-gold">Limited Bridal Calendar</p>
        <h2 className="mt-6 font-display text-5xl sm:text-7xl">Wedding Season Special Packages</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg font-light text-ink-foreground/80">Make your special moments unforgettable with Nikhar Salon & Studio bridal packages.</p>
        <a href="#booking" className={`${btnGold} mt-10`}>Reserve Your Date</a>
      </Reveal>
    </section>
  );
}

const REVIEWS = [
  { n: "Ayesha K.", t: "The team made my wedding events stress-free. The makeup and hair styling were amazing." },
  { n: "Mahnoor S.", t: "Musarat and Eman created my dream bridal look. Everyone at my Barat kept asking who did my makeup!" },
  { n: "Fatima R.", t: "Very hygienic environment and professional staff. Booked my full bridal package and they delivered exactly on time for every event." },
  { n: "Zainab A.", t: "Makeup quality is outstanding — it stayed flawless the whole night and looked beautiful in photos." },
  { n: "Hira M.", t: "Got keratin and a facial before my Nikkah. Their hair and skin expertise is truly next level." },
  { n: "Sana T.", t: "Hurmat understood exactly what I wanted for my Walima. Soft, elegant and so me. Highly recommended." },
];

function Reviews() {
  return (
    <section id="reviews" className="bg-secondary py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Client Love</Eyebrow>
            <h2 className="font-display text-5xl sm:text-6xl">Loved by 566+ brides & clients</h2>
          </div>
          <div className="flex items-center gap-4 bg-background px-6 py-4 shadow-sm">
            <span className="font-display text-5xl">4.7</span>
            <div>
              <div className="flex">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-gold text-gold" />)}</div>
              <p className="text-xs text-muted-foreground">566+ Google reviews</p>
            </div>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.n} delay={(i % 3) * 100}>
              <article className="h-full bg-background p-8 transition-all border border-border">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blush font-display text-xl">{r.n[0]}</div>
                  <div>
                    <p className="font-medium">{r.n}</p>
                    <p className="text-xs text-muted-foreground">Google review</p>
                  </div>
                  <span className="ml-auto font-bold text-muted-foreground">G</span>
                </div>
                <div className="mt-4 flex">{[0, 1, 2, 3, 4].map((k) => <Star key={k} className="h-3.5 w-3.5 fill-gold text-gold" />)}</div>
                <p className="mt-4 leading-relaxed font-light text-muted-foreground">“{r.t}”</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Why() {
  const items = [
    [Crown, "Professional Artists", "Signature looks by Hurmat Jafri, Eman Jafri & Senior Artist Musarat."],
    [Users, "Experienced Beauty Team", "Trained specialists across makeup, hair and skin."],
    [Gem, "Premium Products", "Only high-end, skin-safe international brands."],
    [Award, "Since 1995", "Three decades of trust in Sheikhupura."],
    [Heart, "Bridal Specialists", "Barat, Walima, Nikkah and Mehndi — every event perfected."],
    [Sparkles, "Personalized Services", "Every look tailored to your features and style."],
  ] as const;
  return (
    <section className="mx-auto max-w-7xl px-6 py-28">
      <Reveal className="text-center">
        <div className="flex justify-center"><Eyebrow>Why Nikhar</Eyebrow></div>
        <h2 className="font-display text-5xl sm:text-6xl">The art of being chosen</h2>
      </Reveal>
      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([Icon, t, d]) => (
          <div key={t} className="group bg-background p-10 transition-colors duration-500 hover:bg-secondary">
            <Icon className="h-8 w-8 text-gold transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-6" strokeWidth={1.2} />
            <h3 className="mt-6 font-display text-3xl">{t}</h3>
            <p className="mt-2 font-light text-muted-foreground transition-colors">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Booking() {
  return (
    <section id="booking" className="bg-ink py-20 text-ink-foreground">
      <div className="mx-auto grid max-w-7xl items-stretch gap-12 px-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <Eyebrow>Reservations</Eyebrow>
          <h2 className="font-display text-5xl sm:text-6xl">Book your appointment</h2>
          <p className="mt-6 font-light text-ink-foreground/70">Bridal dates fill quickly during wedding season. Send your request and our team will confirm your slot on WhatsApp.</p>
          <div className="mt-10 space-y-4 text-sm">
            <a href="tel:+923456293535" className="flex items-center gap-3 hover:text-gold"><Phone className="h-4 w-4 text-gold" /> Appointments: 0345-6293535</a>
            <p className="flex items-center gap-3"><Clock className="h-4 w-4 text-gold" /> Open 7 days · 10:00 AM – 7:30 PM</p>
          </div>
          <div className="relative mt-10 hidden overflow-hidden rounded-2xl lg:block">
            <img src={mehndi} alt="Mehndi bridal look by Nikhar" loading="lazy" className="h-56 w-full object-cover transition-transform duration-700 hover:scale-105" />
            <p className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-ink/90 to-transparent p-5 text-sm">Free bridal consultation with every booking request</p>
          </div>
        </Reveal>
        <Reveal delay={150} className="flex items-center rounded-2xl border border-ink-foreground/15 p-8 sm:p-10"><BookingForm /></Reveal>
      </div>
    </section>
  );
}

function Visit() {
  const cards = [
    [CalendarHeart, "Appointments", "Appointments are recommended, especially for bridal bookings and signature services."],
    [Wallet, "Payment", "Cash payment accepted at salon."],
  ] as const;
  return (
    <section id="visit" className="mx-auto max-w-7xl px-6 py-28">
      <Reveal className="border border-gold/40 bg-secondary/50 p-8 sm:p-14">
        <Eyebrow>Before You Visit</Eyebrow>
        <h2 className="font-display text-4xl sm:text-5xl">Good to know</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {cards.map(([Icon, t, d]) => (
            <div key={t}>
              <Icon className="h-6 w-6 text-gold" strokeWidth={1.4} />
              <h3 className="mt-4 font-display text-2xl">{t}</h3>
              <p className="mt-2 font-light text-muted-foreground transition-colors">{d}</p>
            </div>
          ))}
          <div>
            <Sun className="h-6 w-6 text-gold" strokeWidth={1.4} />
            <h3 className="mt-4 font-display text-2xl">Best Visiting Times</h3>
            <p className="mt-2 font-light text-muted-foreground"><span className="font-medium text-foreground">Quiet:</span> 10:00 AM – 1:00 PM</p>
            <p className="font-light text-muted-foreground"><span className="font-medium text-foreground">Busy:</span> Afternoon and Evening</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2">
        <div>
          <p className="font-display text-5xl">Nikhar Salon & Studio</p>
          <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-ink-foreground/60">Bridal & Party Makeup | Hair | Skincare | Aesthetic Clinic</p>
          <div className="mt-10 grid gap-8 text-sm font-light sm:grid-cols-2">
            <address className="flex gap-3 not-italic"><MapPin className="h-4 w-4 shrink-0 text-gold" /><span>House No. 5, Civil Quarters Road,<br />Near M.C. Govt. Girls School,<br />Allama Iqbal Park, Qila Sheikhupura,<br />Punjab 39350</span></address>
            <div className="space-y-3">
              <a href="tel:+92563546649" className="flex gap-3 hover:text-gold"><Phone className="h-4 w-4 text-gold" /> +92 56 3546649</a>
              <a href="tel:0563612798" className="flex gap-3 hover:text-gold"><Phone className="h-4 w-4 text-gold" /> 056-3612798</a>
              <a href="tel:+923456293535" className="flex gap-3 hover:text-gold"><MessageCircle className="h-4 w-4 text-gold" /> 0345-6293535 (Appointments)</a>
              <a href="mailto:nikharsalonandstudio@gmail.com" className="flex gap-3 break-all hover:text-gold"><Mail className="h-4 w-4 shrink-0 text-gold" /> nikharsalonandstudio@gmail.com</a>
              <p className="flex gap-3"><Clock className="h-4 w-4 text-gold" /> Open 7 Days · 10:00 AM – 7:30 PM</p>
            </div>
          </div>
          <div className="mt-10 flex gap-3">
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="glass flex items-center gap-2 rounded-full px-4 py-2 text-xs hover:text-gold"><Instagram className="h-4 w-4" /> 37K+</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="glass flex items-center gap-2 rounded-full px-4 py-2 text-xs hover:text-gold"><Facebook className="h-4 w-4" /> 7.5K+</a>
          </div>
        </div>
        <iframe
          title="Nikhar Salon & Studio location map"
          src="https://www.google.com/maps?q=Nikhar+Salon+%26+Studio+Civil+Quarters+Road+Sheikhupura&output=embed"
          loading="lazy" className="h-80 w-full border border-gold/30 grayscale-[60%] lg:h-full"
        />
      </div>
      <p className="border-t border-gold/15 py-6 text-center text-xs text-ink-foreground/50">© {new Date().getFullYear()} Nikhar Salon & Studio · Beauty excellence since 1995</p>
    </footer>
  );
}

function Index() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Offer />
      <Reviews />
      <Why />
      <Booking />
      <Visit />
      <Footer />
      <a href={waLink("Assalam o Alaikum, I'd like to book an appointment at Nikhar Salon & Studio.")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient text-ink shadow-2xl transition-transform hover:scale-110">
        <MessageCircle className="h-6 w-6" />
      </a>
    </main>
  );
}
