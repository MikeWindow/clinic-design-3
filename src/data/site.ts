export const SITE = {
  clinicName: 'Singh Homeopathic Clinic',
  doctorName: 'Dr. Devinder Singh',
  doctorTitle: 'Homeopathic Physician',
  qualification: 'BHMS (Pb)',
  experience: '21 Years',
  phoneDisplay: '0161-2425853',
  phoneIntl: '+91 161 2425853',
  telHref: 'tel:+911612425853',
  whatsappHref: 'https://wa.me/911612425853',
  domain: 'https://drdevindersingh.com',
  addressFull:
    'VRXQ+3G5, New Model Town, Near Maha Laxmi General Store, Kochar Market, Ludhiana, Punjab 141001, India.',
  addressShort: 'New Model Town, Kochar Market, Ludhiana.',
  mapsEmbed:
    'https://www.google.com/maps?q=VRXQ%2B3G5%2C%20New%20Model%20Town%2C%20Ludhiana%2C%20Punjab%20141001&output=embed',
  mapsDirections:
    'https://www.google.com/maps/search/?api=1&query=VRXQ%2B3G5%2C+New+Model+Town%2C+Ludhiana%2C+Punjab+141001',
  timings: {
    weekdays: 'Monday – Saturday',
    morning: '10:00 AM – 02:00 PM',
    evening: '05:00 PM – 08:00 PM',
    sunday: 'Closed',
  },
} as const;

export const IMAGES = {
  hero: 'https://images.pexels.com/photos/163186/globuli-medical-bless-you-homeopathy-163186.jpeg?auto=compress&cs=tinysrgb&w=1200&h=920&fit=crop',
  heroAlt:
    'White homeopathic globules with medicine bottles, green botanical leaves and lavender flowers arranged on a bright surface',
  about:
    'https://images.pexels.com/photos/39192382/pexels-photo-39192382.jpeg?auto=compress&cs=tinysrgb&w=1000&h=1200&fit=crop',
  aboutAlt:
    'A doctor and patient engaged in a one-on-one consultation in a modern clinic office',
  whyChooseUs:
    'https://images.pexels.com/photos/12599544/pexels-photo-12599544.jpeg?auto=compress&cs=tinysrgb&w=1000&h=1200&fit=crop',
  whyChooseUsAlt:
    'A doctor conducting a patient consultation in a bright, modern medical office',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Doctor', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Clinic Timings', href: '#timings' },
  { label: 'Contact', href: '#contact' },
] as const;
