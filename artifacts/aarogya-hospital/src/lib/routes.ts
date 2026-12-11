// Every page of the site, in one place: the router, page metadata, pre-rendered HTML, and the sitemap all read this.
import { DEPARTMENTS } from './departments';
import { HOSPITAL_INFO } from './hospital';

export type PageKind = 'home' | 'about' | 'services' | 'department' | 'doctors' | 'gallery' | 'reviews' | 'contact' | 'faq';

export type PageRoute = {
  path: string;
  kind: PageKind;
  // Search title (about 60 characters) and description (about 155).
  title: string;
  description: string;
  // Short label for breadcrumbs.
  label: string;
  // For department pages.
  slug?: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: number;
  // Images listed for this page in the sitemap.
  images?: string[];
};

const STATIC_ROUTES: PageRoute[] = [
  {
    path: '/',
    kind: 'home',
    title: HOSPITAL_INFO.title,
    description: HOSPITAL_INFO.description,
    label: 'Home',
    changefreq: 'monthly',
    priority: 1,
    images: ['/assets/hero.jpg'],
  },
  {
    path: '/services',
    kind: 'services',
    title: 'Hospital Services & Departments in Tanuku | Aarogya',
    description: 'All departments at Aarogya Multi Speciality Hospital, Tanuku: 24x7 emergency, general medicine, pulmonology, surgery, urology, gynaecology, neurosurgery, oncology.',
    label: 'Services',
    changefreq: 'monthly',
    priority: 0.9,
  },
  {
    path: '/doctors',
    kind: 'doctors',
    title: 'Doctors in Tanuku | Specialists at Aarogya Hospital',
    description: 'Meet the specialist doctors at Aarogya, Tanuku: pulmonologist, general and laparoscopic surgeon, general physician, and urologist, with daily OP timings.',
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
    label: 'About',
    changefreq: 'yearly',
    priority: 0.7,
  },
  {
    path: '/gallery',
    kind: 'gallery',
    title: 'Hospital Photos | Aarogya Multi Speciality Hospital, Tanuku',
    description: 'Photos of Aarogya Multi Speciality Hospital in Sajjapuram, Tanuku: the building, reception, and pharmacy.',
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
    description: 'Read what patients and families say about Aarogya Multi Speciality Hospital, Tanuku, rated 4.9 from 132 Google reviews.',
    label: 'Reviews',
    changefreq: 'monthly',
    priority: 0.6,
  },
  {
    path: '/contact',
    kind: 'contact',
    title: 'Contact & Directions | Aarogya Hospital, Sajjapuram, Tanuku',
    description: 'Address, phone numbers, OP timings and map for Aarogya Multi Speciality Hospital, Sajjapuram, Tanuku. 24x7 emergency: +91 76749 61013.',
    label: 'Contact',
    changefreq: 'yearly',
    priority: 0.8,
  },
  {
    path: '/faq',
    kind: 'faq',
    title: 'FAQs | Aarogya Multi Speciality Hospital, Tanuku',
    description: 'Answers to common questions about Aarogya Hospital, Tanuku: opening hours, ambulance, departments, booking an appointment, and location.',
    label: 'FAQ',
    changefreq: 'yearly',
    priority: 0.5,
  },
];

const DEPARTMENT_ROUTES: PageRoute[] = DEPARTMENTS.map((department) => ({
  path: `/services/${department.slug}`,
  kind: 'department',
  slug: department.slug,
  title: department.title,
  description: department.description,
  label: department.en.name,
  changefreq: 'monthly',
  priority: 0.8,
}));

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
