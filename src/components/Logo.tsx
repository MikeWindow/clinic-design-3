import { Leaf } from 'lucide-react';

export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label="Singh Homeopathic Clinic – Home"
      className="focus-ring flex items-center gap-3.5 rounded-xl"
    >
      <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-navy to-navy-deep text-white shadow-md shadow-navy/20">
        <Leaf className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-mint"
        />
      </span>
      <span className="leading-tight">
        <span className="block font-heading text-[1.35rem] font-extrabold leading-none tracking-tight text-navy">
          SINGH
        </span>
        <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.18em] text-slatebody">
          Homeopathic Clinic
        </span>
      </span>
    </a>
  );
}
