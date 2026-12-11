"use client";

import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { sendGTMEvent } from "@next/third-parties/google";
import { business } from "@/lib/business";
import { captureAttribution, readAttribution } from "@/lib/attribution";
import { locations } from "@/lib/locations";

type FormState = {
  name: string;
  practice: string;
  email: string;
  phone: string;
  siteType: string;
  suburb: string;
  frequency: string;
  preferredTime: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  practice: "",
  email: "",
  phone: "",
  siteType: "",
  suburb: "",
  frequency: "",
  preferredTime: "",
  message: "",
};

// Medical first, then the other kinds of site Zenith quotes for.
export const SITE_TYPES = [
  "GP practice",
  "Medical centre",
  "Specialist clinic",
  "Allied health",
  "Dental clinic",
  "Day surgery",
  "Pathology or radiology",
  "Aged care",
  "Pharmacy",
  "Veterinary clinic",
  "Office",
  "Childcare or school",
  "Gym or fitness",
  "Warehouse or industrial",
  "Retail",
  "Strata or body corporate",
  "Other",
];

const FREQUENCIES = [
  "Daily",
  "3 to 4 times a week",
  "1 to 2 times a week",
  "Fortnightly",
  "One-off clean",
  "Not sure yet",
];

const TIME_OPTIONS = [
  "Weekday morning",
  "Weekday afternoon",
  "Weekday after 5pm",
  "Saturday",
  "Any time",
];

type Props = {
  /** Where the form sits, sent to GHL so you can see which page converts. */
  source?: string;
  /** Shorter form for service and suburb pages: no message box. */
  compact?: boolean;
  /** Pre-selects the site type, e.g. on a service page. Must match SITE_TYPES. */
  defaultSiteType?: string;
  /** Pre-fills the suburb, e.g. on a suburb page. */
  defaultSuburb?: string;
  /** One field per row, for narrow spots like the hero card. */
  narrow?: boolean;
};

export default function ContactForm({
  source = "contact-page",
  compact = false,
  defaultSiteType = "",
  defaultSuburb = "",
  narrow = false,
}: Props) {
  const rowClass = narrow ? "grid gap-4" : "grid sm:grid-cols-2 gap-5";
  const [form, setForm] = useState<FormState>({
    ...initialState,
    siteType: SITE_TYPES.includes(defaultSiteType) ? defaultSiteType : "",
    suburb: defaultSuburb,
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  // For the spam check: when the form was first shown, and a hidden
  // field people never see but bots fill in.
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const [honeypot, setHoneypot] = useState("");
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setFailed(false);

    captureAttribution(); // in case the form is on the first page viewed
    let ok = false;
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          message: [
            form.message,
            form.siteType && `Site type: ${form.siteType}`,
            form.suburb && `Suburb: ${form.suburb}`,
            form.frequency && `How often: ${form.frequency}`,
            form.preferredTime && `Preferred walkthrough time: ${form.preferredTime}`,
          ]
            .filter(Boolean)
            .join("\n\n"),
          source,
          page_url: window.location.href,
          started_at: startedAt.current,
          company_website: honeypot,
          attribution: readAttribution(),
        }),
      });
      ok = res.ok;
    } catch {
      ok = false;
    }

    setSending(false);
    if (!ok) {
      // Keep what they typed and tell them, instead of a false "thanks".
      setFailed(true);
      return;
    }

    sendGTMEvent({
      event: "contact_form_submitted",
      form_type: "walkthrough_request",
      form_source: source,
    });
    setSubmitted(true);
  };

  const fieldStyle = (name: string) => ({
    backgroundColor: "white",
    border: `1px solid ${focused === name ? "#2A7FBC" : "rgba(13,31,60,0.12)"}`,
    borderRadius: "10px",
    padding: "12px 16px",
    fontSize: "15px",
    color: "#0D1F3C",
    outline: "none",
    width: "100%",
    transition: "border-color 0.2s",
    boxShadow: focused === name ? "0 0 0 3px rgba(42,127,188,0.1)" : "none",
  });

  const labelStyle = {
    fontSize: "12px",
    fontWeight: 600,
    letterSpacing: "0.05em",
    textTransform: "uppercase" as const,
    color: "#6B7A8D",
    marginBottom: "6px",
    display: "block",
  };

  if (submitted) {
    return (
      <div
        className="rounded-2xl p-12 flex flex-col items-center justify-center text-center min-h-64"
        style={{
          backgroundColor: "#F7F9FC",
          border: "1px solid rgba(13,31,60,0.07)",
        }}
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center mb-5"
          style={{ backgroundColor: "rgba(31,122,92,0.12)" }}
        >
          <Send size={22} style={{ color: "#1F7A5C" }} />
        </div>
        <h3
          className="text-xl font-bold mb-2"
          style={{
            color: "#0D1F3C",
            fontFamily: "var(--font-playfair), Georgia, serif",
          }}
        >
          Message received
        </h3>
        <p
          className="text-sm leading-relaxed max-w-xs"
          style={{ color: "#6B7A8D" }}
        >
          {business.walkthroughBookingUrl
            ? "Skip the back-and-forth: pick a walkthrough time that suits you below."
            : "We'll be in touch within one business day to confirm your walkthrough time."}
        </p>
        {business.walkthroughBookingUrl && (
          <iframe
            src={business.walkthroughBookingUrl}
            title="Book your free compliance walkthrough"
            className="w-full mt-6 rounded-xl"
            style={{ minHeight: 640, border: "1px solid rgba(13,31,60,0.08)", backgroundColor: "white" }}
            loading="lazy"
          />
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={narrow ? "space-y-4" : "space-y-5"}>
      {/* Row: Name + Practice */}
      <div className={rowClass}>
        <div>
          <label htmlFor={`name-${source}`} style={labelStyle}>
            Your Name
          </label>
          <input
            id={`name-${source}`}
            name="name"
            type="text"
            required
            placeholder="Jane Smith"
            value={form.name}
            onChange={handleChange}
            onFocus={() => setFocused("name")}
            onBlur={() => setFocused(null)}
            style={fieldStyle("name")}
          />
        </div>
        <div>
          <label htmlFor={`practice-${source}`} style={labelStyle}>
            Practice or Business Name
          </label>
          <input
            id={`practice-${source}`}
            name="practice"
            type="text"
            required
            placeholder="Adelaide Family Medical"
            value={form.practice}
            onChange={handleChange}
            onFocus={() => setFocused("practice")}
            onBlur={() => setFocused(null)}
            style={fieldStyle("practice")}
          />
        </div>
      </div>

      {/* Row: Email + Phone */}
      <div className={rowClass}>
        <div>
          <label htmlFor={`email-${source}`} style={labelStyle}>
            Email Address
          </label>
          <input
            id={`email-${source}`}
            name="email"
            type="email"
            required
            placeholder="jane@yourpractice.com.au"
            value={form.email}
            onChange={handleChange}
            onFocus={() => setFocused("email")}
            onBlur={() => setFocused(null)}
            style={fieldStyle("email")}
          />
        </div>
        <div>
          <label htmlFor={`phone-${source}`} style={labelStyle}>
            Phone Number
          </label>
          <input
            id={`phone-${source}`}
            name="phone"
            type="tel"
            required
            placeholder="(08) XXXX XXXX"
            value={form.phone}
            onChange={handleChange}
            onFocus={() => setFocused("phone")}
            onBlur={() => setFocused(null)}
            style={fieldStyle("phone")}
          />
        </div>
      </div>

      {/* Qualifying questions. The short form (compact) asks only type of
          site and best time; suburb still goes through when a suburb page
          pre-fills it. */}
      {compact ? (
        <div className={rowClass}>
        <div>
          <label htmlFor={`siteType-${source}`} style={labelStyle}>
            Type of Site
          </label>
          <select
            id={`siteType-${source}`}
            name="siteType"
            required
            value={form.siteType}
            onChange={handleChange}
            onFocus={() => setFocused("siteType")}
            onBlur={() => setFocused(null)}
            style={fieldStyle("siteType")}
          >
            <option value="">Choose one</option>
            {SITE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`preferredTime-${source}`} style={labelStyle}>
            Best Time to Visit{" "}
            <span style={{ color: "#6B7A8D", fontWeight: 400 }}>(optional)</span>
          </label>
          <select
            id={`preferredTime-${source}`}
            name="preferredTime"
            value={form.preferredTime}
            onChange={handleChange}
            onFocus={() => setFocused("preferredTime")}
            onBlur={() => setFocused(null)}
            style={fieldStyle("preferredTime")}
          >
            <option value="">Choose a time</option>
            {TIME_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        </div>
      ) : (
        <>
          <div className={rowClass}>
        <div>
          <label htmlFor={`siteType-${source}`} style={labelStyle}>
            Type of Site
          </label>
          <select
            id={`siteType-${source}`}
            name="siteType"
            required
            value={form.siteType}
            onChange={handleChange}
            onFocus={() => setFocused("siteType")}
            onBlur={() => setFocused(null)}
            style={fieldStyle("siteType")}
          >
            <option value="">Choose one</option>
            {SITE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`suburb-${source}`} style={labelStyle}>
            Suburb
          </label>
          <input
            id={`suburb-${source}`}
            name="suburb"
            type="text"
            required
            list={`suburbs-${source}`}
            placeholder="e.g. Norwood"
            value={form.suburb}
            onChange={handleChange}
            onFocus={() => setFocused("suburb")}
            onBlur={() => setFocused(null)}
            style={fieldStyle("suburb")}
          />
          <datalist id={`suburbs-${source}`}>
            {locations.map((l) => (
              <option key={l.slug} value={l.suburb} />
            ))}
          </datalist>
        </div>
          </div>
          <div className={rowClass}>
        <div>
          <label htmlFor={`frequency-${source}`} style={labelStyle}>
            How Often{" "}
            <span style={{ color: "#6B7A8D", fontWeight: 400 }}>(optional)</span>
          </label>
          <select
            id={`frequency-${source}`}
            name="frequency"
            value={form.frequency}
            onChange={handleChange}
            onFocus={() => setFocused("frequency")}
            onBlur={() => setFocused(null)}
            style={fieldStyle("frequency")}
          >
            <option value="">Choose one</option>
            {FREQUENCIES.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`preferredTime-${source}`} style={labelStyle}>
            Best Time to Visit{" "}
            <span style={{ color: "#6B7A8D", fontWeight: 400 }}>(optional)</span>
          </label>
          <select
            id={`preferredTime-${source}`}
            name="preferredTime"
            value={form.preferredTime}
            onChange={handleChange}
            onFocus={() => setFocused("preferredTime")}
            onBlur={() => setFocused(null)}
            style={fieldStyle("preferredTime")}
          >
            <option value="">Choose a time</option>
            {TIME_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
          </div>
        </>
      )}

      {/* Message */}
      {!compact && (
      <div>
        <label htmlFor={`message-${source}`} style={labelStyle}>
          Message{" "}
          <span style={{ color: "#6B7A8D", fontWeight: 400 }}>(optional)</span>
        </label>
        <textarea
          id={`message-${source}`}
          name="message"
          rows={5}
          placeholder="Tell us about your practice — number of rooms, current cleaning setup, any specific concerns..."
          value={form.message}
          onChange={handleChange}
          onFocus={() => setFocused("message")}
          onBlur={() => setFocused(null)}
          style={{
            ...fieldStyle("message"),
            resize: "vertical",
            lineHeight: "1.6",
          }}
        />
      </div>
      )}

      {/* Hidden from people; bots that fill it are dropped */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor={`company_website-${source}`}>Leave this empty</label>
        <input
          id={`company_website-${source}`}
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {failed && (
        <p
          role="alert"
          className="text-sm rounded-lg p-3"
          style={{ color: "#9B1C1C", backgroundColor: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.25)" }}
        >
          Sorry, your request didn&apos;t send. Please try again, or call us on{" "}
          <a href={`tel:${business.phone}`} style={{ fontWeight: 600 }}>{business.phoneDisplay}</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="w-full flex items-center justify-center gap-2.5 text-white font-semibold py-4 rounded-xl text-base tracking-wide transition-all duration-200 hover:opacity-90 active:scale-98"
        style={{ backgroundColor: "#2A7FBC" }}
      >
        {sending ? "Sending..." : "Book my free walkthrough"}
        <Send size={16} />
      </button>

      <p className="text-xs text-center" style={{ color: "#6B7A8D" }}>
        We&apos;ll respond within one business day. No cost, no obligation.
      </p>
      <p className="text-sm text-center" style={{ color: "#6B7A8D" }}>
        Prefer to call?{" "}
        <a href={`tel:${business.phone}`} style={{ color: "#2A7FBC", fontWeight: 600 }}>
          {business.phoneDisplay}
        </a>
      </p>
    </form>
  );
}
