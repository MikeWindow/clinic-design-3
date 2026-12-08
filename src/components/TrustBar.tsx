import { Award, GraduationCap, Heart, MapPin } from 'lucide-react';

const ITEMS = [
  { icon: Award, title: '21+ Years', description: 'Professional Experience' },
  { icon: GraduationCap, title: 'BHMS (Pb)', description: 'Qualified Physician' },
  { icon: Heart, title: 'Patient Focused', description: 'Personalized Consultation' },
  { icon: MapPin, title: 'Ludhiana', description: 'Local Clinic' },
];

export default function TrustBar() {
  return (
    <section aria-label="Clinic credentials" className="relative bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <ul className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {ITEMS.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="group rounded-3xl border border-blue-100 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-royal/25 hover:shadow-card-hover sm:p-7"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-light text-navy shadow-inner transition-all duration-300 group-hover:scale-105 group-hover:bg-royal group-hover:text-white sm:h-16 sm:w-16">
                <Icon className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <p className="mt-5 font-heading text-lg font-extrabold leading-tight text-navy sm:text-2xl">
                {title}
              </p>
              <p className="mt-1.5 text-xs font-semibold leading-snug text-slatebody sm:text-sm">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
