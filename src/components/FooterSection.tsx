import { Download, Eye, Phone, Printer } from 'lucide-react';
import { WEDDING } from '../data/wedding';

interface FooterSectionProps {
  onOpenCardPreview: () => void;
}

export default function FooterSection({ onOpenCardPreview }: FooterSectionProps) {
  return (
    <footer className="bg-navy-clouds relative overflow-hidden px-6 pt-20 pb-14 text-[#e9f0f7]">
      <div className="mx-auto max-w-6xl">
        {/* Top 3-column summary mirroring the reference footer */}
        <div className="grid grid-cols-1 items-center gap-6 text-center md:grid-cols-[1fr_auto_1fr] md:gap-8 md:text-left">
          <div className="font-serif text-base italic leading-relaxed text-[#d4e0ec]">
            With love &amp; blessings
            <br />
            {WEDDING.dayNumber} {WEDDING.monthFull} {WEDDING.year}
            <br />
            Kerala
          </div>

          <div className="text-center font-display text-2xl font-normal tracking-[0.2em] text-white uppercase sm:text-3xl md:whitespace-nowrap">
            {WEDDING.groomShort} &amp; {WEDDING.brideShort}
          </div>

          <div className="font-display text-[10px] tracking-[0.26em] leading-relaxed text-[#c6d6e6] uppercase md:text-right sm:text-[11px]">
            {WEDDING.venueName}
            <br />
            {WEDDING.venueShortCity} · Kerala
          </div>
        </div>

        {/* Save the Wedding Card CTA (direct download of the attached PDF) */}
        <div className="no-print mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={WEDDING.originalCardPdfUrl}
            download={WEDDING.originalCardDownloadName}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/40 px-8 py-2.5 font-display text-[11px] tracking-[0.24em] text-white uppercase transition-colors hover:border-white hover:bg-white/10 whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
            Save the Wedding Card
          </a>

          <button
            type="button"
            onClick={onOpenCardPreview}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-7 py-2.5 font-display text-[11px] tracking-[0.22em] text-[#e0eaf4] uppercase transition-colors hover:border-white/55 hover:bg-white/10 cursor-pointer whitespace-nowrap"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.6} />
            Preview Original Card
          </button>
        </div>

        {/* Divider & secondary actions */}
        <div className="mt-12 border-t border-white/20 pt-8 text-center">
          <div className="no-print flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 font-display text-[10px] tracking-[0.24em] text-[#c8d8e8] uppercase transition-colors hover:text-white cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" strokeWidth={1.6} />
              Download as PDF
            </button>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <a
              href={`tel:${WEDDING.phones[0]}`}
              className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.22em] text-[#c8d8e8] uppercase tabular-nums transition-colors hover:text-white"
            >
              <Phone className="h-3 w-3" strokeWidth={1.6} />
              {WEDDING.phones[0]}
            </a>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <a
              href={`tel:${WEDDING.phones[1]}`}
              className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.22em] text-[#c8d8e8] uppercase tabular-nums transition-colors hover:text-white"
            >
              <Phone className="h-3 w-3" strokeWidth={1.6} />
              {WEDDING.phones[1]}
            </a>
          </div>

          <p className="mt-6 font-serif text-sm italic text-[#b9cde2]">
            Hosted with love by {WEDDING.groomParents} · {WEDDING.groomAddress}
          </p>
        </div>
      </div>
    </footer>
  );
}
