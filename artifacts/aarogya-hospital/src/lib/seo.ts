import { DEPARTMENTS, findDepartment } from './departments';
import {
  AREAS_SERVED,
  DOCTORS,
  FAQ_ITEMS,
  GALLERY_IMAGES,
  HOSPITAL_ALTERNATE_NAMES,
  HOSPITAL_INFO,
  MEDICAL_SERVICES,
  MEDICAL_SPECIALTIES,
} from './hospital';
import { breadcrumbTrail, findRoute, ROUTES, type PageRoute } from './routes';

// Pure (no DOM), so the build can bake the same JSON-LD into each page's HTML for crawlers that skip JavaScript.
export function buildStructuredData(origin: string, path = '/') {
  const route = findRoute(path) ?? ROUTES[0];
  const absolute = (p: string) => new URL(p, `${origin}/`).href;
  const pageUrl = absolute(route.path);
  const homeUrl = `${origin}/`;
  const hospitalId = `${origin}/#hospital`;
  const address = {
    '@type': 'PostalAddress',
    streetAddress: HOSPITAL_INFO.address,
    addressLocality: `${HOSPITAL_INFO.locality}, ${HOSPITAL_INFO.nearbyCity}`,
    addressRegion: HOSPITAL_INFO.region,
    postalCode: HOSPITAL_INFO.postalCode,
    addressCountry: HOSPITAL_INFO.country,
  };
  const geo = { '@type': 'GeoCoordinates', latitude: HOSPITAL_INFO.latitude, longitude: HOSPITAL_INFO.longitude };
  const allDay = {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  };
  const daily = (opens: string, closes: string) => ({ ...allDay, opens, closes });
  const physicianId = (index: number) => `${origin}/#physician-${index + 1}`;

  // The full hospital record: on the home, about, and contact pages.
  const hospital = {
    '@type': ['Hospital', 'MedicalOrganization'],
    '@id': hospitalId,
    name: HOSPITAL_INFO.name,
    alternateName: HOSPITAL_ALTERNATE_NAMES,
    description: `${HOSPITAL_INFO.name} is a 24x7 multi speciality hospital in ${HOSPITAL_INFO.locality}, ${HOSPITAL_INFO.nearbyCity}, ${HOSPITAL_INFO.region}, offering emergency and ICU care, pulmonology, general medicine, general and laparoscopic surgery, neurosurgery, oncology, urology, rheumatology, gynaecology, pregnancy and delivery care, and infertility treatment.`,
    slogan: 'Corporate-level medical care for everyone, provided by specialist doctors.',
    url: homeUrl,
    telephone: HOSPITAL_INFO.phone,
    contactPoint: [
      { '@type': 'ContactPoint', telephone: HOSPITAL_INFO.telephone, contactType: 'emergency', availableLanguage: ['en', 'te'], hoursAvailable: allDay },
      { '@type': 'ContactPoint', telephone: HOSPITAL_INFO.alternatePhone, contactType: 'customer service', availableLanguage: ['en', 'te'] },
    ],
    address,
    geo,
    hasMap: HOSPITAL_INFO.googleMapsUrl,
    areaServed: AREAS_SERVED.map((name) => ({ '@type': 'Place', name })),
    logo: absolute(HOSPITAL_INFO.logo),
    image: GALLERY_IMAGES.map((image) => absolute(image.path)),
    foundingDate: String(HOSPITAL_INFO.foundingYear),
    openingHoursSpecification: allDay,
    isAcceptingNewPatients: true,
    amenityFeature: { '@type': 'LocationFeatureSpecification', name: 'Wheelchair-accessible entrance', value: true },
    medicalSpecialty: MEDICAL_SPECIALTIES,
    availableService: MEDICAL_SERVICES.map((service) => ({ '@type': service.type, name: service.name })),
    department: [
      {
        '@type': 'MedicalClinic',
        '@id': `${origin}/#outpatient`,
        name: `${HOSPITAL_INFO.name} Outpatient Department (OP)`,
        telephone: HOSPITAL_INFO.phone,
        address,
        openingHoursSpecification: [daily('09:00', '14:00'), daily('18:00', '21:00')],
      },
      ...DEPARTMENTS.map((department) => ({ '@id': `${absolute(`/services/${department.slug}`)}#department` })),
    ],
    member: DOCTORS.map((doctor, index) => ({ '@type': 'Physician', '@id': physicianId(index), name: doctor.name, url: absolute('/doctors') })),
    sameAs: [HOSPITAL_INFO.instagramUrl, HOSPITAL_INFO.facebookUrl, HOSPITAL_INFO.googleMapsUrl],
  };
  // A short hospital record for the other pages, enough to stand on its own.
  const hospitalBrief = {
    '@type': ['Hospital', 'MedicalOrganization'],
    '@id': hospitalId,
    name: HOSPITAL_INFO.name,
    url: homeUrl,
    telephone: HOSPITAL_INFO.phone,
    address,
    geo,
    logo: absolute(HOSPITAL_INFO.logo),
    image: absolute(HOSPITAL_INFO.image),
  };
  const physician = (index: number) => {
    const doctor = DOCTORS[index];
    return {
      '@type': 'Physician',
      '@id': physicianId(index),
      name: doctor.name,
      description: `${doctor.department} specialist in ${HOSPITAL_INFO.nearbyCity}: ${doctor.care}`,
      medicalSpecialty: { '@id': doctor.medicalSpecialty },
      image: absolute(`${doctor.photo}-800.webp`),
      telephone: HOSPITAL_INFO.phone,
      address,
      geo,
      url: absolute('/doctors'),
      worksFor: { '@id': hospitalId },
      hospitalAffiliation: { '@id': hospitalId },
      hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Medical qualification', name: doctor.degree },
    };
  };
  const website = {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    url: homeUrl,
    name: HOSPITAL_INFO.name,
    alternateName: HOSPITAL_ALTERNATE_NAMES,
    inLanguage: ['en-IN', 'te-IN'],
    publisher: { '@id': hospitalId },
  };
  const webPage = (type: string, extra: Record<string, unknown> = {}) => ({
    '@type': type,
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: route.title,
    description: route.description,
    inLanguage: 'en-IN',
    primaryImageOfPage: { '@type': 'ImageObject', contentUrl: absolute(route.share.path), width: route.share.width, height: route.share.height, caption: route.share.alt },
    keywords: route.keywords.join(', '),
    isPartOf: { '@id': `${origin}/#website` },
    about: { '@id': hospitalId },
    ...(route.kind === 'home' ? {} : { breadcrumb: { '@id': `${pageUrl}#breadcrumb` } }),
    ...extra,
  });
  const breadcrumb = route.kind === 'home' ? [] : [{
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: breadcrumbTrail(route).map((item: PageRoute, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: absolute(item.path),
    })),
  }];
  const faqPage = {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  let graph: unknown[];
  switch (route.kind) {
    case 'home':
      graph = [hospital, ...DOCTORS.map((_, index) => physician(index)), website, webPage('MedicalWebPage', { specialty: MEDICAL_SPECIALTIES })];
      break;
    case 'about':
      graph = [hospital, website, webPage('AboutPage'), ...breadcrumb];
      break;
    case 'contact':
      graph = [hospital, website, webPage('ContactPage'), ...breadcrumb];
      break;
    case 'services':
      graph = [hospitalBrief, website, webPage('MedicalWebPage', {
        specialty: MEDICAL_SPECIALTIES,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: DEPARTMENTS.map((department, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: department.en.name,
            url: absolute(`/services/${department.slug}`),
          })),
        },
      }), ...breadcrumb];
      break;
    case 'department': {
      const department = findDepartment(route.slug ?? '')!;
      const doctorIndex = department.doctor ? DOCTORS.findIndex((doctor) => doctor.initials === department.doctor) : -1;
      const clinic = {
        '@type': 'MedicalClinic',
        '@id': `${pageUrl}#department`,
        name: `${department.en.name}, ${HOSPITAL_INFO.name}, ${HOSPITAL_INFO.nearbyCity}`,
        description: department.en.lead,
        url: pageUrl,
        medicalSpecialty: department.specialty,
        availableService: department.en.offers.map((offer) => ({ '@type': 'MedicalProcedure', name: offer })),
        parentOrganization: { '@id': hospitalId },
        telephone: HOSPITAL_INFO.phone,
        address,
        geo,
        areaServed: AREAS_SERVED.map((name) => ({ '@type': 'Place', name })),
        ...(department.slug === 'emergency-care' ? { openingHoursSpecification: allDay } : {}),
        ...(doctorIndex >= 0 ? { employee: { '@id': physicianId(doctorIndex) } } : {}),
      };
      graph = [
        hospitalBrief,
        clinic,
        ...(doctorIndex >= 0 ? [physician(doctorIndex)] : []),
        website,
        webPage('MedicalWebPage', { specialty: department.specialty, mainEntity: { '@id': `${pageUrl}#department` } }),
        ...breadcrumb,
      ];
      break;
    }
    case 'doctors':
      graph = [hospitalBrief, ...DOCTORS.map((_, index) => physician(index)), website, webPage('MedicalWebPage', {
        mainEntity: { '@type': 'ItemList', itemListElement: DOCTORS.map((_, index) => ({ '@type': 'ListItem', position: index + 1, item: { '@id': physicianId(index) } })) },
      }), ...breadcrumb];
      break;
    case 'gallery':
      graph = [hospitalBrief, website, webPage('ImageGallery', {
        image: GALLERY_IMAGES.map((image) => ({ '@type': 'ImageObject', contentUrl: absolute(image.path), caption: image.caption })),
      }), ...breadcrumb];
      break;
    case 'faq':
      graph = [hospitalBrief, website, webPage('WebPage'), faqPage, ...breadcrumb];
      break;
    default:
      graph = [hospitalBrief, website, webPage('WebPage'), ...breadcrumb];
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

function setMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(selector);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.append(meta);
  }
  meta.content = content;
}

function setLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
  let link = document.head.querySelector<HTMLLinkElement>(selector);
  if (!link) {
    link = document.createElement('link');
    link.rel = rel;
    if (hreflang) link.hreflang = hreflang;
    document.head.append(link);
  }
  link.href = href;
}

export function updateSearchMetadata(pathname: string, configuredSiteUrl?: string) {
  const origin = new URL(configuredSiteUrl || `https://${HOSPITAL_INFO.siteDomain}`).origin;
  const route = findRoute(pathname);
  const isLocal = /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);
  const existingSchema = document.getElementById('aarogya-jsonld') as HTMLScriptElement | null;
  if (!route) {
    // Unknown address: the 404 page is never indexed.
    document.title = `Page not found | ${HOSPITAL_INFO.name}`;
    setMeta('meta[name="robots"]', 'name', 'robots', 'noindex, nofollow');
    existingSchema?.remove();
    return;
  }
  const pageUrl = new URL(route.path, `${origin}/`).href;
  const imageUrl = new URL(route.share.path, `${origin}/`).href;

  document.title = route.title;
  setMeta('meta[name="description"]', 'name', 'description', route.description);
  setMeta('meta[name="keywords"]', 'name', 'keywords', route.keywords.join(', '));
  setMeta('meta[name="robots"]', 'name', 'robots', HOSPITAL_INFO.noindex || isLocal ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1');
  setMeta('meta[name="theme-color"]', 'name', 'theme-color', '#A8195F');
  setMeta('meta[property="og:title"]', 'property', 'og:title', route.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', route.description);
  setMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
  setMeta('meta[property="og:url"]', 'property', 'og:url', pageUrl);
  setMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl);
  setMeta('meta[property="og:image:width"]', 'property', 'og:image:width', String(route.share.width));
  setMeta('meta[property="og:image:height"]', 'property', 'og:image:height', String(route.share.height));
  setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', route.share.alt);
  setMeta('meta[property="og:locale"]', 'property', 'og:locale', 'en_IN');
  setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', route.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', route.description);
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);
  setMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', route.share.alt);
  setLink('canonical', pageUrl);
  setLink('alternate', pageUrl, 'en-IN');
  setLink('alternate', pageUrl, 'x-default');

  // The build already ships this page's JSON-LD in its HTML; refresh it in place rather than duplicating it.
  const script = existingSchema ?? document.createElement('script');
  script.id = 'aarogya-jsonld';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(buildStructuredData(origin, route.path));
  if (!existingSchema) document.head.append(script);
}
