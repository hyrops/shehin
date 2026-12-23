import { CalendarPlus, Clock, MapPin, Phone, Sparkles } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import { buildGoogleCalendarUrl, buildIcsContent } from '../utils/wedding';

export default function CelebrationSection() {
  const mapsUrl = WEDDING.mapsUrl;
  const calendarUrl = buildGoogleCalendarUrl(WEDDING.calendarEvent);

  const handleDownloadIcs = () => {
    const ics = buildIcsContent(WEDDING.calendarEvent);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'shehin-sulekha-wedding.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="details"
      className="bg-star-lattice relative px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-xl">
        {/* Section Header with formal invitation letter copy */}
        <div className="text-left sm:text-center">
          <p className="font-display text-[11px] tracking-[0.3em] text-[#546c88] uppercase">
            The Celebration
          </p>
          <h2 className="mt-4 font-serif text-4xl font-light leading-[1.15] text-[#1e2f4a] sm:text-5xl">
            One auspicious day,
            <br />
            <em className="font-serif italic text-[#3d5980]">one joy shared</em>
          </h2>
          <p className="mx-auto mt-6 max-w-lg font-serif text-lg leading-[1.7] text-[#3a5273] sm:text-[19px]">
            <span className="block font-arabic text-2xl text-[#b89552] mb-1">
              {WEDDING.salamText}
            </span>
            “{WEDDING.openingQuote}”
          </p>
          <p className="mx-auto mt-4 max-w-lg font-serif text-[17px] leading-[1.75] text-[#344b6a] sm:text-lg">
            We, <strong className="font-medium text-[#1e2f4a]">{WEDDING.groomParents}</strong>,{' '}
            {WEDDING.groomAddress}, humbly invite you, along with your family, to share in the
            joyous celebration of the wedding of our son{' '}
            <strong className="font-medium text-[#1e2f4a]">{WEDDING.groomFull}</strong> with{' '}
            <strong className="font-medium text-[#1e2f4a]">{WEDDING.brideFull}</strong>, daughter of{' '}
            <strong className="font-medium text-[#1e2f4a]">{WEDDING.brideParents}</strong>,{' '}
            {WEDDING.brideAddress}.
          </p>
        </div>

        {/* Iconic Event Article Card with faint "01" numeral */}
        <article className="relative mt-16">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 right-0 font-serif text-6xl font-light leading-none text-[#1e2f4a]/10 select-none sm:text-7xl"
          >
            01
          </span>

          <p className="font-display text-[11px] tracking-[0.26em] text-[#546c88] uppercase">
            {WEDDING.displayDate} · {WEDDING.hijriDate}
          </p>
          <h3 className="mt-2 font-display text-2xl font-normal tracking-[0.14em] text-[#1e2f4a] uppercase sm:text-[32px]">
            Nikkah &amp; Wedding
          </h3>
          <span aria-hidden="true" className="mt-4 block h-px w-10 bg-[#1e2f4a]/35" />

          {/* Single clean elevated card */}
          <div className="mt-6 rounded-xl border border-[#1e2f4a]/14 bg-[#f7fbff] shadow-[0_10px_34px_rgba(30,47,74,0.06)]">
            {/* Nikkah Time */}
            <div className="flex items-start gap-4 border-b border-[#1e2f4a]/10 p-5 sm:p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e6eff8] text-[#273c5c]">
                <Sparkles className="h-4 w-4" strokeWidth={1.6} />
              </div>
              <div>
                <p className="font-display text-[10px] tracking-[0.26em] text-[#546c88] uppercase">
                  Nikkah
                </p>
                <p className="mt-1 font-display text-sm tracking-[0.12em] text-[#1e2f4a] uppercase tabular-nums sm:text-[15px]">
                  {WEDDING.nikkahTimeFull}
                </p>
              </div>
            </div>

            {/* Party Time */}
            <div className="flex items-start gap-4 border-b border-[#1e2f4a]/10 p-5 sm:p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e6eff8] text-[#273c5c]">
                <Clock className="h-4 w-4" strokeWidth={1.6} />
              </div>
              <div>
                <p className="font-display text-[10px] tracking-[0.26em] text-[#546c88] uppercase">
                  Bride &amp; Groom’s Party
                </p>
                <p className="mt-1 font-display text-sm tracking-[0.12em] text-[#1e2f4a] uppercase tabular-nums sm:text-[15px]">
                  {WEDDING.partyTimeFull}
                </p>
              </div>
            </div>

            {/* Venue */}
            <div className="flex items-start gap-4 border-b border-[#1e2f4a]/10 p-5 sm:p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e6eff8] text-[#273c5c]">
                <MapPin className="h-4 w-4" strokeWidth={1.6} />
              </div>
              <div>
                <p className="font-display text-[10px] tracking-[0.26em] text-[#546c88] uppercase">
                  Venue
                </p>
                <p className="mt-1 font-display text-sm tracking-[0.12em] text-[#1e2f4a] uppercase sm:text-[15px]">
                  {WEDDING.venueName}
                </p>
                <p className="mt-0.5 font-serif text-base italic text-[#546c88]">
                  {WEDDING.venueLocation}
                </p>
              </div>
            </div>

            {/* Contact Phones */}
            <div className="flex items-start gap-4 p-5 sm:p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e6eff8] text-[#273c5c]">
                <Phone className="h-4 w-4" strokeWidth={1.6} />
              </div>
              <div>
                <p className="font-display text-[10px] tracking-[0.26em] text-[#546c88] uppercase">
                  Contact
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-serif text-lg text-[#1e2f4a] tabular-nums">
                  <a
                    href={`tel:${WEDDING.phones[0]}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {WEDDING.phones[0]}
                  </a>
                  <span aria-hidden="true" className="text-[#9bb0c6]">
                    ·
                  </span>
                  <a
                    href={`tel:${WEDDING.phones[1]}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {WEDDING.phones[1]}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Primary & Secondary Action Buttons */}
          <div className="no-print mt-5 flex flex-col gap-3">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#2f4263] px-6 py-3 font-display text-[11px] tracking-[0.24em] text-white uppercase shadow-[0_8px_20px_rgba(30,47,74,0.18)] transition-all duration-200 hover:bg-[#1e2f4a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b89552] whitespace-nowrap"
            >
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.8} />
              Venue Location
            </a>

            <a
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg border border-[#1e2f4a]/18 bg-white px-6 py-3 font-display text-[11px] tracking-[0.24em] text-[#1e2f4a] uppercase transition-all duration-200 hover:border-[#1e2f4a]/35 hover:bg-[#f7fbff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b89552] whitespace-nowrap"
            >
              <CalendarPlus className="h-3.5 w-3.5" strokeWidth={1.8} />
              Add to Calendar
            </a>

            <button
              type="button"
              onClick={handleDownloadIcs}
              className="mx-auto mt-1 font-serif text-sm italic text-[#546c88] underline-offset-4 transition-colors hover:text-[#1e2f4a] hover:underline cursor-pointer"
            >
              Download .ics reminder for Apple or Outlook Calendar
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
