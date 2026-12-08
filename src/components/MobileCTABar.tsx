import { MessageCircle, Phone } from 'lucide-react';
import { SITE } from '@/data/site';

export default function MobileCTABar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-blue-100 bg-white/95 shadow-[0_-8px_24px_-12px_rgba(18,52,107,0.25)] backdrop-blur lg:hidden"
      role="navigation"
      aria-label="Quick contact actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5 px-4 py-3">
        <a
          href={SITE.telHref}
          className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-royal px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-navy"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call Now
        </a>
        <a
          href={SITE.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact the clinic on WhatsApp (number pending verification)"
          className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-mint/40 bg-mint/10 px-4 py-3 text-sm font-bold text-mint transition-colors hover:bg-mint hover:text-white"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
