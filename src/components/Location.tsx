import { MapPin, Navigation } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SITE } from '@/data/site';

export default function Location() {
  return (
    <section id="location" className="bg-soft">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Clinic Location"
          title="Find Our Clinic in Ludhiana"
        />

        <div className="mx-auto mt-14 grid max-w-6xl items-stretch gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="flex flex-col justify-center rounded-3xl border border-blue-100 bg-white p-8 shadow-card sm:p-10">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-white shadow-lg shadow-navy/20">
              <MapPin className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
            </span>
            <h3 className="mt-6 font-heading text-2xl font-extrabold text-navy">
              {SITE.clinicName}
            </h3>
            <p className="mt-4 border-l-4 border-royal/25 pl-4 text-[15px] leading-[1.75] text-slatebody">
              {SITE.addressFull}
            </p>
            <a
              href={SITE.mapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring mt-8 inline-flex items-center justify-center gap-2.5 rounded-full bg-royal px-8 py-4 text-base font-bold text-white shadow-lg shadow-royal/25 transition-all hover:-translate-y-0.5 hover:bg-royal-dark hover:shadow-xl"
            >
              <Navigation className="h-5 w-5" aria-hidden="true" />
              Get Directions
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-card">
            <iframe
              title="Google Map showing Singh Homeopathic Clinic, New Model Town, Ludhiana"
              src={SITE.mapsEmbed}
              width="600"
              height="450"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full min-h-[340px] w-full border-0 sm:min-h-[400px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
