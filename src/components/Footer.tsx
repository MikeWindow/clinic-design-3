import { MapPin, Phone } from 'lucide-react';
import Logo from './Logo';
import { SITE } from '@/data/site';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Timings', href: '#timings' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-deep text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-3 lg:gap-16">
          <div>
            <div className="[&_span]:!text-white [&_span span]:!text-slate-300">
              <Logo />
            </div>
            <p className="mt-6 max-w-xs text-sm leading-[1.75] text-slate-400">
              Professional Homeopathic Consultation in Ludhiana.
            </p>
          </div>

          <nav aria-label="Footer quick links">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-[0.16em] text-white">
              Quick Links
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="focus-ring inline-flex items-center gap-2 rounded px-0 py-1 text-[15px] font-medium text-slate-300 transition-all hover:translate-x-1 hover:text-white"
                  >
                    <span aria-hidden="true" className="h-px w-3 bg-royal" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-[0.16em] text-white">
              Contact Details
            </h3>
            <ul className="mt-5 space-y-4 text-[15px]">
              <li>
                <a
                  href={SITE.telHref}
                  className="focus-ring inline-flex items-center gap-2.5 rounded font-semibold text-slate-300 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span className="leading-relaxed">New Model Town, Ludhiana, Punjab.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="text-center text-xs leading-relaxed text-slate-500">
            Website information is for general awareness and does not replace professional medical
            consultation.
          </p>
          <p className="mt-3 text-center text-sm font-semibold text-slate-400">
            © 2026 Singh Homeopathic Clinic. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
