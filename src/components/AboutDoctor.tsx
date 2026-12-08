import { BadgeCheck, Briefcase, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { IMAGES, SITE } from '@/data/site';

const POINTS = [
  { icon: BadgeCheck, label: 'Qualification', value: 'BHMS (Pb)' },
  { icon: Briefcase, label: 'Experience', value: '21 Years' },
  { icon: MapPin, label: 'Practice Location', value: 'Model Gram, Ludhiana' },
];

export default function AboutDoctor() {
  return (
    <section id="about" className="bg-sky-light/60">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <figure className="relative order-2 mx-auto w-full max-w-md lg:order-1 lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -left-5 -top-5 h-full w-full rounded-[2.25rem] border-2 border-royal/15 sm:-left-6 sm:-top-6"
            />
            <img
              src={IMAGES.about}
              alt={IMAGES.aboutAlt}
              width={1000}
              height={1200}
              loading="lazy"
              className="relative aspect-[4/4.6] w-full rounded-[2.25rem] object-cover shadow-[0_32px_70px_-28px_rgba(11,32,71,0.4)] lg:aspect-[4/4.8]"
            />
            <figcaption className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 px-5 py-4 text-center shadow-lg backdrop-blur">
              <span className="block font-heading text-base font-extrabold text-navy">
                {SITE.doctorName}
              </span>
              <span className="mt-0.5 block text-xs font-bold uppercase tracking-wide text-royal">
                {SITE.doctorTitle} · {SITE.qualification}
              </span>
            </figcaption>
          </figure>

          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Meet Your Doctor"
              title="About Dr. Devinder Singh"
            />
            <p className="mt-6 text-base leading-[1.8] text-slatebody sm:text-lg">
              {SITE.doctorName} is a qualified BHMS Homeopathic Physician practising in Model Gram,
              Ludhiana. With over 21 years of experience, he provides personalized homeopathic
              consultations with attention to individual patient needs.
            </p>
            <ul className="mt-9 grid gap-4 sm:grid-cols-3">
              {POINTS.map(({ icon: Icon, label, value }) => (
                <li
                  key={label}
                  className="rounded-2xl border border-blue-100 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-light text-royal">
                    <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-slatebody">
                    {label}
                  </p>
                  <p className="mt-1 font-heading text-[15px] font-extrabold text-navy">{value}</p>
                </li>
              ))}
            </ul>
            <p className="mt-7 rounded-2xl border border-blue-100 bg-white/70 px-5 py-4 text-xs leading-relaxed text-slatebody sm:text-[13px]">
              The photograph shown is a generic professional image used as a placeholder until the
              clinic provides an actual photograph of {SITE.doctorName}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
