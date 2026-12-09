import { useState, type FormEvent } from "react";
import { z } from "zod";
import { MessageCircle } from "lucide-react";
import { EVENT_TYPES, waLink } from "./data";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  phone: z.string().trim().regex(/^[0-9+\-\s]{7,20}$/, "Please enter a valid phone number"),
  event: z.enum(EVENT_TYPES, { message: "Please choose a service" }),
  date: z.string().min(1, "Please choose a preferred date"),
  message: z.string().trim().max(1000).optional(),
});

const field = "w-full border-b border-gold/40 bg-transparent py-3 text-ink-foreground placeholder:text-ink-foreground/40 outline-hidden transition-colors focus:border-gold";

export function BookingForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const r = schema.safeParse(raw);
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    const d = r.data;
    const text = `Assalam o Alaikum Nikhar Salon & Studio,\nI'd like to request an appointment.\n\nName: ${d.name}\nPhone: ${d.phone}\nService: ${d.event}\nPreferred date: ${d.date}${d.message ? `\nMessage: ${d.message}` : ""}`;
    window.open(waLink(text), "_blank", "noopener");
    setSent(true);
  }

  const Err = ({ k }: { k: string }) => (errors[k] ? <p className="mt-1 text-xs text-blush">{errors[k]}</p> : null);

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="text-[11px] uppercase tracking-[0.14em] text-gold">Full Name</label>
        <input id="name" name="name" maxLength={100} placeholder="Your name" className={field} />
        <Err k="name" />
      </div>
      <div>
        <label htmlFor="phone" className="text-[11px] uppercase tracking-[0.14em] text-gold">Phone Number</label>
        <input id="phone" name="phone" type="tel" maxLength={20} placeholder="03xx-xxxxxxx" className={field} />
        <Err k="phone" />
      </div>
      <div>
        <label htmlFor="event" className="text-[11px] uppercase tracking-[0.14em] text-gold">Event Type</label>
        <select id="event" name="event" defaultValue="" className={`${field} [&>option]:bg-ink`}>
          <option value="" disabled>Select a service</option>
          {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <Err k="event" />
      </div>
      <div>
        <label htmlFor="date" className="text-[11px] uppercase tracking-[0.14em] text-gold">Preferred Date</label>
        <input id="date" name="date" type="date" className={`${field} [color-scheme:dark]`} />
        <Err k="date" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="text-[11px] uppercase tracking-[0.14em] text-gold">Message</label>
        <textarea id="message" name="message" rows={3} maxLength={1000} placeholder="Tell us about your event, look or questions" className={`${field} resize-none`} />
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row">
        <button type="submit" className="rounded-full bg-gold-gradient px-8 transition-all hover:shadow-lg py-4 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-transform hover:opacity-90">
          Request Appointment
        </button>
        <a href={waLink("Assalam o Alaikum, I'd like to book an appointment at Nikhar Salon & Studio.")} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/50 px-8 py-4 text-xs uppercase tracking-[0.14em] text-ink-foreground transition-colors hover:bg-gold/10">
          <MessageCircle className="h-4 w-4" /> Book on WhatsApp
        </a>
      </div>
      {sent && <p role="status" className="text-sm text-gold-soft sm:col-span-2">Thank you! Your request has opened in WhatsApp — just press send and our team will confirm your appointment.</p>}
    </form>
  );
}
