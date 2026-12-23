import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { WEDDING } from '../data/wedding';

interface CardPreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CardPreviewModal({ open, onClose }: CardPreviewModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="card-preview-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0f1b2e]/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-white/20 bg-[#f7fbff] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#1e2f4a]/12 px-5 py-4">
          <div className="min-w-0">
            <h3
              id="card-preview-title"
              className="truncate font-display text-sm tracking-[0.2em] text-[#1e2f4a] uppercase"
            >
              Original Wedding Invitation Card
            </h3>
            <p className="font-serif text-sm italic text-[#546c88]">
              {WEDDING.groomFull} &amp; {WEDDING.brideFull}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={WEDDING.originalCardPdfUrl}
              download={WEDDING.originalCardDownloadName}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#1e2f4a] px-4 py-1.5 font-display text-[10px] tracking-[0.2em] text-white uppercase transition-colors hover:bg-[#2c4469]"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.7} />
              Download
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close card preview"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1e2f4a]/16 text-[#1e2f4a] transition-colors hover:bg-[#e6eff8] cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-[#e8f0f7]">
          <iframe
            src={WEDDING.originalCardPdfUrl}
            title="Original wedding invitation letter PDF"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
