import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SITE } from '@/data/site';

export default function Contact() {
  return (
    <section id="contact" className="bg-navy-deep">
      <div
        aria-hidden="true"
        className="pointer-events-none bg-[radial-gradient(50rem_25rem_at_15%_0%,rgba(37,99,235,0.25),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <SectionHeading
          light
          eyebrow="Contact & Appointments"
          title="Consult Dr. Devinder Singh Today"
          description="For clinic enquiries and consultation appointments, get in touch with Singh Homeopathic Clinic."
        />

        <div className="mx-auto mt-16 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={SITE.telHref}
            className="group rounded-3xl border border-white/10 bg-white/[0.07] p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-royal/50 hover:bg-white/[0.12] hover:shadow-xl"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 transition-colors group-hover:bg-royal">
              <Phone className="h-6 w-6 text-sky-300" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">
              Phone
            </h3>
            <p className="mt-2 font-heading text-xl font-extrabold text-white transition-colors group-hover:text-sky-300">
              {SITE.phoneDisplay}
            </p>
          </a>

          <div className="rounded-3xl border border-white/10 bg-white/[0.07] p-7 backdrop-blur">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
              <MessageCircle className="h-6 w-6 text-sky-300" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">
              Clinic
            </h3>
            <p className="mt-2 font-heading text-lg font-extrabold leading-snug text-white">
              {SITE.clinicName}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.07] p-7 backdrop-blur">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
              <MapPin className="h-6 w-6 text-sky-300" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">
              Location
            </h3>
            <p className="mt-2 text-[15px] font-semibold leading-snug text-white">
              {SITE.addressShort}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.07] p-7 backdrop-blur">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
              <Clock className="h-6 w-6 text-sky-300" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">
              Timings
            </h3>
            <p className="mt-2 text-[15px] font-semibold leading-snug text-white">
              Monday – Saturday
              <span className="mt-0.5 block text-sm text-slate-300">10 AM – 2 PM · 5 PM – 8 PM</span>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={SITE.telHref}
            className="focus-ring inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-10 py-4 text-base font-bold text-navy shadow-xl transition-all hover:-translate-y-0.5 hover:bg-sky-light hover:shadow-2xl sm:w-auto"
          >
            <Phone className="h-5 w-5 text-royal" aria-hidden="true" />
            Call Clinic
          </a>
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact the clinic on WhatsApp (number pending verification)"
            className="focus-ring inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-mint px-10 py-4 text-base font-bold text-white shadow-xl shadow-mint/25 transition-all hover:-translate-y-0.5 hover:brightness-95 hover:shadow-2xl sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={SITE.mapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/[0.06] px-10 py-4 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/[0.14] hover:shadow-xl sm:w-auto"
          >
            <Navigation className="h-5 w-5" aria-hidden="true" />
            Get Directions
          </a>
        </div>

        <p className="mx-auto mt-9 max-w-2xl text-center text-xs leading-relaxed text-slate-400">
          WhatsApp contact is provided as a placeholder until the clinic confirms the number. For
          confirmed appointments, please call the clinic directly.
        </p>
      </div>
    </section>
  );
}
