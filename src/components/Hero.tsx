import { CalendarClock, Phone, ShieldCheck } from 'lucide-react';
import { IMAGES, SITE } from '@/data/site';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-soft pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70rem_35rem_at_80%_-10%,rgba(36,87,214,0.09),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-sky-light blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:px-8 lg:pb-28 lg:pt-20">
        <div>
          <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-navy shadow-sm sm:text-xs">
            <ShieldCheck className="h-4 w-4 text-mint" aria-hidden="true" />
            BHMS (Pb) | 21+ Years of Experience
          </p>
          <h1 className="animate-fade-up-delay-1 mt-7 font-heading text-[2.6rem] font-extrabold leading-[1.08] tracking-tight text-navy sm:text-6xl xl:text-[4.1rem]">
            Singh Homeopathic Clinic
          </h1>
          <p className="animate-fade-up-delay-1 mt-5 max-w-xl font-heading text-xl font-bold leading-[1.3] text-ink sm:text-2xl xl:text-[1.7rem]">
            Personalized Homeopathic Care for Your Better Health
          </p>
          <p className="animate-fade-up-delay-2 mt-5 max-w-xl text-base leading-[1.75] text-slatebody sm:text-lg">
            Consult {SITE.doctorName}, an experienced Homeopathic Physician in Ludhiana. Discover a
            professional, patient-focused approach to healthcare and personalized consultation.
          </p>
          <div className="animate-fade-up-delay-2 mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="focus-ring inline-flex items-center justify-center rounded-full bg-royal px-9 py-4 text-base font-bold text-white shadow-lg shadow-royal/30 transition-all hover:-translate-y-0.5 hover:bg-royal-dark hover:shadow-xl hover:shadow-royal/30"
            >
              Book Appointment
            </a>
            <a
              href={SITE.telHref}
              className="focus-ring inline-flex items-center justify-center gap-2.5 rounded-full border border-navy/15 bg-white px-9 py-4 text-base font-bold text-navy shadow-sm transition-all hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-lg"
            >
              <Phone className="h-5 w-5 text-royal" aria-hidden="true" />
              Call Now
            </a>
          </div>
          <p className="animate-fade-up-delay-3 mt-7 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-slatebody shadow-sm ring-1 ring-blue-100/80">
            <CalendarClock className="h-4 w-4 text-royal" aria-hidden="true" />
            <span>Monday – Saturday</span>
            <span aria-hidden="true" className="text-slate-300">|</span>
            <span>10 AM – 2 PM</span>
            <span aria-hidden="true" className="text-slate-300">|</span>
            <span>5 PM – 8 PM</span>
          </p>
        </div>

        <div className="animate-fade-up-delay-2 relative">
          <div
            aria-hidden="true"
            className="absolute -right-5 -top-5 hidden h-full w-full rounded-[2.25rem] bg-gradient-to-br from-sky-light to-royal-tint sm:block"
          />
          <figure className="relative overflow-hidden rounded-[2.25rem] shadow-[0_32px_70px_-24px_rgba(11,32,71,0.4)] ring-1 ring-white/60">
            <img
              src={IMAGES.hero}
              alt={IMAGES.heroAlt}
              width={1200}
              height={920}
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.02] lg:aspect-[5/4.4]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy-deep/25 via-transparent to-transparent"
            />
            <figcaption className="absolute bottom-5 left-5 right-5 flex items-center gap-4 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur sm:right-auto sm:min-w-[19rem]">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint/10 text-mint">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="text-[15px] font-bold leading-snug text-navy">
                Personalized homeopathic consultation
                <span className="mt-0.5 block text-xs font-semibold text-slatebody">
                  {SITE.qualification} · {SITE.experience} experience · Ludhiana
                </span>
              </span>
            </figcaption>
          </figure>
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -left-4 hidden h-24 w-24 rounded-2xl border-2 border-royal/15 bg-white/60 lg:block"
          />
        </div>
      </div>
    </section>
  );
}
