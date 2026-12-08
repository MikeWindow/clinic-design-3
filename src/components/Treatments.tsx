import {
  Activity,
  HeartPulse,
  Leaf,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import SectionHeading from './SectionHeading';

const TREATMENTS = [
  { icon: HeartPulse, title: 'General Health', description: 'Consultation for general health concerns.' },
  { icon: Activity, title: 'Digestive Health', description: 'Consultation for digestive health concerns.' },
  { icon: Sparkles, title: 'Skin Health', description: 'Consultation for common skin-related concerns.' },
  {
    icon: ShieldCheck,
    title: 'Allergies & Immunity',
    description: 'Consultation for allergy-related concerns and individual health needs.',
  },
  {
    icon: Leaf,
    title: 'Lifestyle & Wellness',
    description: 'Personalized consultation for general wellness concerns.',
  },
  {
    icon: Stethoscope,
    title: 'Chronic Health Concerns',
    description: 'Consultation for ongoing or long-term health concerns.',
  },
];

export default function Treatments() {
  return (
    <section id="treatments" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeading
          eyebrow="Our Consultation Areas"
          title="Homeopathic Consultation for Different Health Concerns"
          description="Consultation focused on understanding individual health concerns and discussing appropriate care."
        />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="group relative h-full overflow-hidden rounded-3xl border border-blue-100 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-royal/30 hover:shadow-card-hover sm:p-9"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sky-light transition-transform duration-500 group-hover:scale-[2.2]"
              />
              <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-white shadow-lg shadow-navy/25 transition-all duration-300 group-hover:scale-105 group-hover:bg-royal">
                <Icon className="h-8 w-8" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h3 className="relative mt-7 font-heading text-xl font-extrabold text-navy">
                {title}
              </h3>
              <p className="relative mt-3 text-[15px] leading-[1.7] text-slatebody">{description}</p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-12 max-w-3xl rounded-2xl border border-blue-100 bg-sky-light/70 px-6 py-5 text-center text-xs leading-relaxed text-slatebody sm:text-[13px]">
          Consultations are personalized to each patient. Information on this website is for general
          awareness and does not replace professional medical consultation, diagnosis, or treatment.
        </p>
      </div>
    </section>
  );
}
