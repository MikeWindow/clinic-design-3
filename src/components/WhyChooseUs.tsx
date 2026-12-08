import { BadgeCheck, MapPin, Sparkles, UserRound } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { IMAGES } from '@/data/site';

const BENEFITS = [
  {
    icon: UserRound,
    title: 'Experienced Physician',
    description: 'Consultation with Dr. Devinder Singh, with over 21 years of professional experience.',
  },
  {
    icon: BadgeCheck,
    title: 'Qualified Doctor',
    description: 'BHMS (Pb) qualified Homeopathic Physician.',
  },
  {
    icon: Sparkles,
    title: 'Personalized Consultation',
    description: 'Attention to individual patient concerns and consultation needs.',
  },
  {
    icon: MapPin,
    title: 'Convenient Location',
    description: 'Located in New Model Town, near Kochar Market, Ludhiana.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-soft">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              title="Why Visit Singh Homeopathic Clinic?"
            />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {BENEFITS.map(({ icon: Icon, title, description }) => (
                <li
                  key={title}
                  className="group rounded-3xl border border-blue-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-royal/25 hover:shadow-card-hover sm:p-7"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-light text-navy transition-all duration-300 group-hover:scale-105 group-hover:bg-royal group-hover:text-white">
                    <Icon className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-extrabold text-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-[1.7] text-slatebody">{description}</p>
                </li>
              ))}
            </ul>
          </div>

          <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 h-full w-full rounded-[2.25rem] bg-gradient-to-br from-sky-light to-royal-tint sm:-bottom-6 sm:-right-6"
            />
            <img
              src={IMAGES.whyChooseUs}
              alt={IMAGES.whyChooseUsAlt}
              width={1000}
              height={1200}
              loading="lazy"
              className="relative aspect-[4/4.6] w-full rounded-[2.25rem] object-cover shadow-[0_32px_70px_-28px_rgba(11,32,71,0.4)] lg:aspect-[4/4.8]"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
