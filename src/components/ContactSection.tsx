import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Send } from 'lucide-react';
import { OFFICIAL_PROFILES } from '../data/artistData';

const BOOKING_EMAIL = 'TWNTY5records@gmail.com';

const BUDGET_TIERS = [
  'Club Headliner',
  'Festival / Main Stage',
  'Beach Club / Sunset Residency',
  'Remix / Studio Commission',
  'Negotiable / To Be Discussed',
];

export function ContactSection() {
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [cityVenue, setCityVenue] = useState('');
  const [budget, setBudget] = useState(BUDGET_TIERS[0]);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BOOKING_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!eventName.trim()) {
      setErrorMsg('Please enter the Event or Festival Name.');
      return;
    }
    if (!eventDate.trim()) {
      setErrorMsg('Please specify a target Date or Weekend.');
      return;
    }
    if (!cityVenue.trim()) {
      setErrorMsg('Please specify the City and Venue.');
      return;
    }
    if (!message.trim()) {
      setErrorMsg('Please include set times, billing details, or travel logistics.');
      return;
    }

    const lines = [
      'JUST DENNIS — PROMOTER BOOKING INQUIRY',
      `Event Name: ${eventName.trim()}`,
      `Date: ${eventDate.trim()}`,
      `City / Venue: ${cityVenue.trim()}`,
      `Offer / Budget: ${budget}`,
      `Details: ${message.trim()}`,
    ];

    setSubmittedBrief(lines.join('\n'));
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleReset = () => {
    setSubmittedBrief(null);
    setCopiedBrief(false);
    setEventName('');
    setEventDate('');
    setCityVenue('');
    setMessage('');
    setErrorMsg('');
  };

  const mailtoUrl = submittedBrief
    ? `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(
        `Booking Inquiry: ${eventName.trim()} (${eventDate.trim()})`
      )}&body=${encodeURIComponent(submittedBrief)}`
    : `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent('JUST DENNIS — Club / Festival Booking Inquiry')}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-10 lg:py-14 bg-[#263544] text-white border-b border-[#455A6E]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-7">
          <p className="text-xs font-semibold tracking-wider text-[#D4AF37] mb-1.5">
            Direct Booking &amp; Talent Desk
          </p>
          <h2
            id="contact-heading"
            className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Book JUST DENNIS
          </h2>
          <p className="text-sm text-[#D1DCE5] mt-2 leading-relaxed">
            Direct promoter booking desk for clubs, sunset beach venues, international festivals,
            and bespoke remixes.
          </p>
        </div>

        {/* Split Layout: Left (Direct Email + Quick-Chat + Links) · Right (Streamlined Promoter Form) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* One-Click Direct Email & Quick-Chat Card (#314354) */}
            <div className="rounded-2xl border border-[#455A6E] bg-[#314354] p-6 sm:p-7 space-y-5 shadow-lg">
              <div>
                <p className="text-xs font-semibold text-[#D4AF37] mb-1">
                  One-Click Booking Email
                </p>
                <a
                  href={mailtoUrl}
                  className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-white hover:text-[#D4AF37] transition-colors inline-flex items-center gap-2 break-all"
                >
                  <Mail className="w-5 h-5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>{BOOKING_EMAIL}</span>
                </a>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#B89327] text-[#0F171F] text-xs font-bold transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#455A6E] bg-[#1C2834] hover:border-[#D4AF37] text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#D1DCE5]" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-[#455A6E]">
                <p className="text-xs font-semibold text-[#D4AF37] mb-3">
                  Quick-Chat Artist Channels
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href="https://www.instagram.com/justdennisibiza/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-[#455A6E] bg-[#1C2834] hover:border-[#D4AF37] transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <MessageCircle className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">Instagram DM</p>
                        <p className="text-[11px] text-[#D1DCE5] truncate">@justdennisibiza</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#D1DCE5] group-hover:text-[#D4AF37] shrink-0" />
                  </a>

                  <a
                    href="https://x.com/justdennisibiza"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-[#455A6E] bg-[#1C2834] hover:border-[#D4AF37] transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <MessageCircle className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">X / Twitter DM</p>
                        <p className="text-[11px] text-[#D1DCE5] truncate">@justdennisibiza</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#D1DCE5] group-hover:text-[#D4AF37] shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* Verified Music, Shop & Social Links (#314354) */}
            <div className="rounded-2xl border border-[#455A6E] bg-[#314354] p-6 sm:p-7 shadow-lg">
              <h3 className="font-[var(--font-display)] text-base font-bold text-white mb-1">
                Verified Platforms &amp; Stores
              </h3>
              <p className="text-xs text-[#D1DCE5] mb-4">
                Official streaming profiles and social channels.
              </p>
              <div className="grid grid-cols-2 gap-2">
                {OFFICIAL_PROFILES.filter(
                  (channel) =>
                    !['Dead As Disko · Beatport', 'BeatStats', 'Studio 25 Shop'].includes(
                      channel.name
                    )
                ).map((channel) => (
                  <a
                    key={channel.name}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-[#455A6E] bg-[#1C2834] hover:border-[#D4AF37] transition-colors"
                  >
                    <span className="text-xs font-semibold text-[#D1DCE5] group-hover:text-[#D4AF37] truncate">
                      {channel.name}
                    </span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#D1DCE5] group-hover:text-[#D4AF37] shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Streamlined Promoter Booking Inquiry Form (#314354) */}
          <div className="lg:col-span-7 rounded-2xl border border-[#455A6E] bg-[#314354] p-5 sm:p-6 shadow-lg">
            {submittedBrief ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] text-[#D4AF37] shrink-0 mt-0.5">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-[var(--font-display)] text-xl font-bold text-white">
                      Booking Enquiry Ready to Send
                    </h3>
                    <p className="text-sm text-[#D1DCE5] mt-1">
                      No email has been sent yet. Your booking enquiry is formatted below—click
                      Open in Email App to send it, or copy the text into your own message.
                    </p>
                  </div>
                </div>

                <pre className="p-4 rounded-xl border border-[#455A6E] bg-[#1C2834] text-xs sm:text-sm text-[#D1DCE5] whitespace-pre-wrap leading-relaxed">
                  {submittedBrief}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#B89327] text-[#0F171F] text-xs font-bold transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg border border-[#455A6E] bg-[#1C2834] hover:border-[#D4AF37] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {copiedBrief ? (
                      <>
                        <Check className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#D1DCE5]" aria-hidden="true" />
                        <span>Copy Inquiry</span>
                      </>
                    )}
                  </button>

                  <a
                    href="https://www.instagram.com/justdennisibiza/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg border border-[#455A6E] bg-[#1C2834] hover:border-[#D4AF37] text-white text-xs font-semibold transition-colors"
                  >
                    <span>Send via Instagram DM</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-lg text-[#D1DCE5] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-[#455A6E]">
                  <h3 className="font-[var(--font-display)] text-lg font-bold text-white">
                    Promoter Booking Inquiry Form
                  </h3>
                  <p className="text-xs text-[#D1DCE5] mt-0.5">
                    Submit event parameters for availability, routing, and fee confirmation.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-event-name"
                      className="block text-xs font-semibold text-white mb-1.5"
                    >
                      Event Name *
                    </label>
                    <input
                      id="booking-event-name"
                      type="text"
                      required
                      value={eventName}
                      onChange={(e) => setEventName(e.target.value)}
                      placeholder="Club Night / Festival Edition"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#455A6E] bg-[#1C2834] text-sm text-white placeholder:text-[#96AAB9] focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold text-white mb-1.5"
                    >
                      Date *
                    </label>
                    <input
                      id="booking-date"
                      type="text"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      placeholder="e.g. Saturday, 17 July 2027"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#455A6E] bg-[#1C2834] text-sm text-white placeholder:text-[#96AAB9] focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-city-venue"
                      className="block text-xs font-semibold text-white mb-1.5"
                    >
                      City / Venue *
                    </label>
                    <input
                      id="booking-city-venue"
                      type="text"
                      required
                      value={cityVenue}
                      onChange={(e) => setCityVenue(e.target.value)}
                      placeholder="e.g. Ibiza Beach Club / Amsterdam Club / Festival"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#455A6E] bg-[#1C2834] text-sm text-white placeholder:text-[#96AAB9] focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-budget"
                      className="block text-xs font-semibold text-white mb-1.5"
                    >
                      Offer / Budget
                    </label>
                    <select
                      id="booking-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#455A6E] bg-[#1C2834] text-sm text-white focus:border-[#D4AF37] focus:outline-none transition-colors"
                    >
                      {BUDGET_TIERS.map((tier) => (
                        <option key={tier} value={tier}>
                          {tier}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-xs font-semibold text-white mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="booking-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share set duration, stage capacity, lineup context, travel/hotel coverage, and promoter contact details..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#455A6E] bg-[#1C2834] text-sm text-white placeholder:text-[#96AAB9] focus:border-[#D4AF37] focus:outline-none transition-colors resize-y"
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="px-4 py-3 rounded-lg border border-[#D4AF37] bg-[#D4AF37]/15 text-xs font-semibold text-[#D4AF37]"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#B89327] text-[#0F171F] text-sm font-bold transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Booking Enquiry</span>
                  </button>
                  <span className="text-xs text-[#D1DCE5]">
                    Amsterdam - Ibiza - Beyond · Worldwide bookings
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
