import { CalendarDays, Clock, Phone, Sun, Moon } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SITE } from '@/data/site';

export default function Timings() {
  return (
    <section id="timings" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Clinic Timings"
          title="Visit Our Clinic"
          description="Plan your visit during the clinic's consultation hours."
        />

        <div className="mx-auto mt-14 max-w-5xl">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="group rounded-3xl border border-blue-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-8">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-white shadow-lg shadow-navy/20 transition-colors group-hover:bg-royal">
                <CalendarDays className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-heading text-lg font-extrabold text-navy">
                Monday – Saturday
              </h3>
              <div className="mt-5 space-y-4">
                <div className="flex items-center gap-3 rounded-xl bg-sky-light/80 px-4 py-3.5">
                  <Sun className="h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slatebody">
                      Morning
                    </p>
                    <p className="font-heading text-[15px] font-extrabold text-navy">
                      {SITE.timings.morning}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-sky-light/80 px-4 py-3.5">
                  <Moon className="h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slatebody">
                      Evening
                    </p>
                    <p className="font-heading text-[15px] font-extrabold text-navy">
                      {SITE.timings.evening}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="group rounded-3xl border border-blue-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-8">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-white shadow-lg shadow-navy/20 transition-colors group-hover:bg-royal">
                <Clock className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-heading text-lg font-extrabold text-navy">Sunday</h3>
              <div className="mt-5 flex flex-1 items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-soft px-6 py-10">
                <p className="font-heading text-2xl font-extrabold uppercase tracking-[0.1em] text-slate-400">
                  Closed
                </p>
              </div>
              <p className="mt-5 text-center text-[13px] leading-relaxed text-slatebody">
                The clinic remains closed on Sundays.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-navy to-navy-deep p-7 shadow-lg shadow-navy/25 sm:p-8">
              <div>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <Phone className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-heading text-xl font-extrabold text-white">
                  Call Before Visiting
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-slate-300">
                  Ensure a consultation slot by calling the clinic ahead of your visit.
                </p>
              </div>
              <a
                href={SITE.telHref}
                className="focus-ring mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-base font-bold text-navy shadow-md transition-all hover:-translate-y-0.5 hover:bg-sky-light hover:shadow-lg"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
