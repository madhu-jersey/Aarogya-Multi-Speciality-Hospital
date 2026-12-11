// Every page of the site, in one place: the router, page metadata, pre-rendered HTML, and the sitemap all read this.
import { DEPARTMENTS } from './departments';
import { DOCTORS, HOSPITAL_INFO, SEO_KEYWORDS } from './hospital';

export type PageKind = 'home' | 'about' | 'services' | 'department' | 'doctors' | 'gallery' | 'reviews' | 'contact' | 'faq';

// The picture shown when a page is shared (WhatsApp, Facebook, X) and in search previews.
export type ShareImage = { path: string; width: number; height: number; alt: string };

export type PageRoute = {
  path: string;
  kind: PageKind;
  // Search title (30–60 characters) and description (120–160).
  title: string;
  description: string;
  // The page's main heading, for crawlers that do not run JavaScript.
  heading: string;
  // Search phrases this page is written for.
  keywords: string[];
  share: ShareImage;
  // Short label for breadcrumbs.
  label: string;
  // For department pages.
  slug?: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: number;
  // Images listed for this page in the sitemap.
  images?: string[];
};

const PLACE = `${HOSPITAL_INFO.locality}, ${HOSPITAL_INFO.nearbyCity}`;

const HOSPITAL_PHOTO: ShareImage = {
  path: '/assets/hero.jpg',
  width: 851,
  height: 768,
  alt: `Exterior of ${HOSPITAL_INFO.name}, ${PLACE}, ${HOSPITAL_INFO.region}`,
};

const doctorPhoto = (initials: string): ShareImage | undefined => {
  const doctor = DOCTORS.find((d) => d.initials === initials);
  return doctor && {
    path: `${doctor.photo}-1152.webp`,
    width: 1152,
    height: 768,
    alt: `${doctor.name}, ${doctor.department} specialist at ${HOSPITAL_INFO.name}, ${PLACE}`,
  };
};

const STATIC_ROUTES: PageRoute[] = [
  {
    path: '/',
    kind: 'home',
    title: HOSPITAL_INFO.title,
    description: HOSPITAL_INFO.description,
    heading: `${HOSPITAL_INFO.name}, ${PLACE}`,
    keywords: SEO_KEYWORDS,
    share: HOSPITAL_PHOTO,
    label: 'Home',
    changefreq: 'monthly',
    priority: 1,
    images: ['/assets/hero.jpg'],
  },
  {
    path: '/services',
    kind: 'services',
    title: 'Hospital Services & Departments in Tanuku | Aarogya',
    description: 'Departments at Aarogya Multi Speciality Hospital, Tanuku: 24x7 emergency, general medicine, pulmonology, surgery, urology, gynaecology, neurosurgery.',
    heading: 'Hospital services and departments in Tanuku',
    keywords: ['hospital services Tanuku', 'multi speciality hospital Tanuku', 'hospital departments Tanuku', 'specialist doctors Tanuku', 'emergency hospital Tanuku', 'maternity hospital Tanuku', 'Aarogya hospital services'],
    share: HOSPITAL_PHOTO,
    label: 'Services',
    changefreq: 'monthly',
    priority: 0.9,
  },
  {
    path: '/doctors',
    kind: 'doctors',
    title: 'Doctors in Tanuku | Specialists at Aarogya Hospital',
    description: 'Meet the specialist doctors at Aarogya, Tanuku: pulmonologist, general and laparoscopic surgeon, general physician, and urologist, with daily OP timings.',
    heading: 'Specialist doctors at Aarogya Multi Speciality Hospital, Tanuku',
    keywords: ['doctors in Tanuku', 'specialist doctors Tanuku', 'pulmonologist Tanuku', 'laparoscopic surgeon Tanuku', 'general physician Tanuku', 'urologist Tanuku', 'OP timings Tanuku'],
    share: HOSPITAL_PHOTO,
    label: 'Doctors',
    changefreq: 'monthly',
    priority: 0.9,
    images: [
      '/assets/doctors/dr-r-k-naidu-puppala-1152.webp',
      '/assets/doctors/dr-s-visweswara-reddy-1152.webp',
      '/assets/doctors/dr-bollineni-krishna-1152.webp',
      '/assets/doctors/dr-v-d-prasad-muthyala-1152.webp',
    ],
  },
  {
    path: '/about',
    kind: 'about',
    title: 'About Aarogya Hospital, Tanuku | Our Story Since 2021',
    description: 'How Aarogya Multi Speciality Hospital in Sajjapuram, Tanuku grew from one service in 2021 to complete care, and why families choose us.',
    heading: 'About Aarogya Multi Speciality Hospital, Tanuku',
    keywords: ['Aarogya hospital Tanuku', 'about Aarogya Multi Speciality Hospital', 'trusted hospital Tanuku', 'hospital in Sajjapuram', 'best hospital Tanuku'],
    share: HOSPITAL_PHOTO,
    label: 'About',
    changefreq: 'yearly',
    priority: 0.7,
  },
  {
    path: '/gallery',
    kind: 'gallery',
    title: 'Hospital Photos | Aarogya Multi Speciality Hospital, Tanuku',
    description: 'Photos of Aarogya Multi Speciality Hospital in Sajjapuram, Tanuku: the hospital building by day and at dusk, the reception, and the 24/7 pharmacy.',
    heading: 'Photos of Aarogya Multi Speciality Hospital, Tanuku',
    keywords: ['Aarogya hospital photos', 'hospital in Tanuku photos', 'Aarogya hospital Sajjapuram', 'hospital building Tanuku', '24/7 pharmacy Tanuku'],
    share: { path: '/assets/gallery/hospital-exterior-dusk-1200.webp', width: 1200, height: 581, alt: `${HOSPITAL_INFO.name} at dusk, ${PLACE}` },
    label: 'Gallery',
    changefreq: 'monthly',
    priority: 0.5,
    images: [
      '/assets/gallery/hospital-exterior-1200.webp',
      '/assets/gallery/hospital-exterior-dusk-1200.webp',
      '/assets/gallery/pharmacy-1200.webp',
      '/assets/gallery/reception-768.webp',
    ],
  },
  {
    path: '/reviews',
    kind: 'reviews',
    title: 'Patient Reviews | Aarogya Hospital, Tanuku (4.9 on Google)',
    description: 'Read what patients and families say about Aarogya Multi Speciality Hospital, Sajjapuram, Tanuku, rated 4.9 out of 5 from 132 Google reviews.',
    heading: 'Patient reviews of Aarogya Multi Speciality Hospital, Tanuku',
    keywords: ['Aarogya hospital reviews', 'hospital reviews Tanuku', 'best rated hospital Tanuku', 'Aarogya hospital Google reviews'],
    share: HOSPITAL_PHOTO,
    label: 'Reviews',
    changefreq: 'monthly',
    priority: 0.6,
  },
  {
    path: '/contact',
    kind: 'contact',
    title: 'Contact & Directions | Aarogya Hospital, Sajjapuram, Tanuku',
    description: 'Address, phone numbers, OP timings and map for Aarogya Multi Speciality Hospital, Sajjapuram, Tanuku. 24x7 emergency: +91 76749 61013.',
    heading: 'Contact and directions: Aarogya Multi Speciality Hospital, Sajjapuram, Tanuku',
    keywords: ['Aarogya hospital address', 'Aarogya hospital phone number', 'hospital near me Tanuku', 'hospital in Sajjapuram', 'hospital directions Tanuku'],
    share: HOSPITAL_PHOTO,
    label: 'Contact',
    changefreq: 'yearly',
    priority: 0.8,
  },
  {
    path: '/faq',
    kind: 'faq',
    title: 'FAQs | Aarogya Multi Speciality Hospital, Tanuku',
    description: 'Answers to common questions about Aarogya Hospital, Tanuku: opening hours, ambulance, departments, booking an appointment, and location.',
    heading: 'Frequently asked questions about Aarogya Multi Speciality Hospital',
    keywords: ['Aarogya hospital timings', 'ambulance Tanuku', 'hospital open 24 hours Tanuku', 'book doctor appointment Tanuku'],
    share: HOSPITAL_PHOTO,
    label: 'FAQ',
    changefreq: 'yearly',
    priority: 0.5,
  },
];

const DEPARTMENT_ROUTES: PageRoute[] = DEPARTMENTS.map((department) => {
  const photo = department.doctor ? doctorPhoto(department.doctor) : undefined;
  return {
    path: `/services/${department.slug}`,
    kind: 'department',
    slug: department.slug,
    title: department.title,
    description: department.description,
    heading: department.en.h1,
    keywords: department.keywords,
    share: photo ?? HOSPITAL_PHOTO,
    label: department.en.name,
    changefreq: 'monthly',
    priority: 0.8,
    images: photo ? [photo.path] : undefined,
  };
});

export const ROUTES: PageRoute[] = [...STATIC_ROUTES, ...DEPARTMENT_ROUTES];

export function findRoute(path: string) {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return ROUTES.find((route) => route.path === clean);
}

// Breadcrumb trail for a page: Home > (Services >) Page.
export function breadcrumbTrail(route: PageRoute) {
  if (route.kind === 'home') return [] as PageRoute[];
  const home = ROUTES[0];
  if (route.kind === 'department') return [home, findRoute('/services')!, route];
  return [home, route];
}
