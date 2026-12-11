import { type ReactNode } from 'react';
import { Ambulance, Baby, Bone, Brain, Check, Clock3, Droplets, Ribbon, Scissors, Stethoscope, Wind, type LucideIcon } from 'lucide-react';
import { Link } from 'wouter';
import { DIRECTIONS, Icon, PHONE, TEL } from './common';
import { PageHeadingContext, Reveal, revealWhenLoaded, TitleText } from './Sections';
import { DEPARTMENTS, type Department } from '@/lib/departments';
import { DOCTORS } from '@/lib/hospital';
import { useLanguage } from '@/lib/i18n';
import { breadcrumbTrail, type PageRoute } from '@/lib/routes';

const DEPARTMENT_ICONS: Record<string, LucideIcon> = {
  'emergency-care': Ambulance,
  'general-medicine': Stethoscope,
  pulmonology: Wind,
  'general-laparoscopic-surgery': Scissors,
  urology: Droplets,
  'obstetrics-gynaecology': Baby,
  neurosurgery: Brain,
  oncology: Ribbon,
  rheumatology: Bone,
};

function DepartmentIcon({ slug, className = 'department-icon' }: { slug: string; className?: string }) {
  const Glyph = DEPARTMENT_ICONS[slug] ?? Stethoscope;
  return <span className={className} aria-hidden="true"><Glyph /></span>;
}

export function Breadcrumbs({ route }: { route: PageRoute }) {
  const { t, lang } = useLanguage();
  const trail = breadcrumbTrail(route);
  const label = (item: PageRoute) => {
    if (item.kind === 'home') return t.pages.home;
    if (item.kind === 'department') return DEPARTMENTS.find((d) => d.slug === item.slug)?.[lang].name ?? item.label;
    const byKind: Partial<Record<PageRoute['kind'], string>> = {
      about: t.pages.about, services: t.nav.services, doctors: t.nav.doctors, gallery: t.nav.gallery,
      reviews: t.nav.reviews, contact: t.nav.visit, faq: t.nav.faq,
    };
    return byKind[item.kind] ?? item.label;
  };
  return (
    <div className="breadcrumb-bar">
      <nav className="container breadcrumb" aria-label={t.pages.breadcrumb}>
        <ol>
          {trail.map((item, index) => (
            <li key={item.path}>
              {index < trail.length - 1 ? <Link href={item.path}>{label(item)}</Link> : <span aria-current="page">{label(item)}</span>}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

// An inner page: breadcrumbs, then its main section (whose heading becomes the h1), then any further sections.
export function PageLayout({ route, primary, children }: { route: PageRoute; primary: ReactNode; children?: ReactNode }) {
  return (
    <>
      <Breadcrumbs route={route} />
      <PageHeadingContext.Provider value={true}>{primary}</PageHeadingContext.Provider>
      {children}
    </>
  );
}

export function DepartmentsGrid({ exclude }: { exclude?: string }) {
  const { t, lang } = useLanguage();
  const list = DEPARTMENTS.filter((department) => department.slug !== exclude);
  return (
    <section className="section departments-section" aria-labelledby="departments-heading">
      <div className="container">
        <Reveal><h2 id="departments-heading">{exclude ? t.pages.otherDepartments : <TitleText title={t.pages.departments} />}</h2></Reveal>
        {!exclude && <Reveal><p className="section-subline">{t.pages.departmentsSubline}</p></Reveal>}
        <div className="departments-grid">
          {list.map((department) => (
            <Link className="department-card reveal" key={department.slug} href={`/services/${department.slug}`}>
              <DepartmentIcon slug={department.slug} />
              <strong>{department[lang].name}</strong>
              <span>{department[lang].offers.slice(0, 3).join(' · ')}</span>
              <span className="department-card-more">{t.pages.viewDepartment}<Icon name="arrow" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CallBand() {
  const { t } = useLanguage();
  return (
    <section className="call-band" aria-label={t.pages.needHelp}>
      <div className="container call-band-inner reveal">
        <div>
          <h2>{t.pages.needHelp}</h2>
          <p>{t.pages.needHelpLine}</p>
        </div>
        <div className="call-band-actions">
          <a className="button" href={TEL}><Icon name="phone" />{PHONE}</a>
          <a className="button button-outline" href={DIRECTIONS} target="_blank" rel="noopener noreferrer"><Icon name="pin" /><span>{t.hero.directions}</span></a>
        </div>
      </div>
    </section>
  );
}

function SpecialistCard({ initials }: { initials: string }) {
  const { t } = useLanguage();
  const doctor = DOCTORS.find((d) => d.initials === initials);
  if (!doctor) return null;
  const text = t.doctors.list[doctor.initials];
  return (
    <div className="specialist-card">
      <p className="specialist-label">{t.pages.yourSpecialist}</p>
      <div className="specialist-body">
        <div className="specialist-photo">
          <span className="doctor-photo-placeholder" style={{ backgroundImage: `url(${doctor.placeholder})` }} aria-hidden="true" />
          <img
            className="doctor-photo"
            src={`${doctor.photo}-800.webp`}
            alt={t.doctors.photoAlt(text.name, text.department)}
            width="800"
            height="533"
            loading="lazy"
            decoding="async"
            ref={revealWhenLoaded}
          />
        </div>
        <div>
          <h3>{text.name}</h3>
          <p className="specialist-degree" lang="en">{doctor.degree}</p>
          <Link className="specialist-link" href="/doctors">{t.nav.doctors}<Icon name="arrow" /></Link>
        </div>
      </div>
    </div>
  );
}

export function DepartmentPage({ department, route }: { department: Department; route: PageRoute }) {
  const { t, lang } = useLanguage();
  const text = department[lang];
  const doctor = department.doctor ? DOCTORS.find((d) => d.initials === department.doctor) : undefined;
  const timings = doctor ? t.doctors.list[doctor.initials].timings : department.slug === 'emergency-care' ? [t.hours.emergencyTime] : t.hours.opSlots;
  return (
    <>
      <Breadcrumbs route={route} />
      <section className="section department-section">
        <div className="container">
          <Reveal><p className="section-label department-eyebrow"><DepartmentIcon slug={department.slug} className="department-icon department-icon--hero" />{text.name}</p></Reveal>
          <Reveal><h1 className="department-title">{text.h1}</h1></Reveal>
          <Reveal><p className="department-lead">{text.lead}</p></Reveal>
          <div className="department-layout">
            <div className="department-offers reveal">
              <h2>{t.pages.whatWeOffer}</h2>
              <ul className="service-list">
                {text.offers.map((offer) => <li key={offer}><Check className="icon" />{offer}</li>)}
              </ul>
              {text.note && <p className="department-note">{text.note}</p>}
            </div>
            <aside className="department-side reveal">
              {doctor && <SpecialistCard initials={doctor.initials} />}
              <div className="department-hours">
                <h2>{t.pages.timings}</h2>
                {timings.map((slot) => <p key={slot}><Clock3 aria-hidden="true" />{slot}</p>)}
                <p className="department-emergency">{t.pages.emergencyAlways}</p>
              </div>
              <div className="department-actions">
                <a className="button" href={TEL}><Icon name="phone" />{t.doctors.callToBook}</a>
                <a className="button button-outline" href={DIRECTIONS} target="_blank" rel="noopener noreferrer"><Icon name="pin" /><span>{t.hero.directions}</span></a>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <DepartmentsGrid exclude={department.slug} />
    </>
  );
}
