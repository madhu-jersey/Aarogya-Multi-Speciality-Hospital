import { Link } from 'wouter';
import { InstagramLink, PHONE, TEL } from './common';
import { DEPARTMENTS } from '@/lib/departments';
import { HOSPITAL_INFO } from '@/lib/hospital';
import { useLanguage } from '@/lib/i18n';

export function Footer() {
  const { t, lang } = useLanguage();
  const links = [
    { label: t.pages.home, href: '/' },
    { label: t.pages.about, href: '/about' },
    { label: t.nav.services, href: '/services' },
    { label: t.nav.doctors, href: '/doctors' },
    { label: t.nav.gallery, href: '/gallery' },
    { label: t.nav.reviews, href: '/reviews' },
    { label: t.nav.visit, href: '/contact' },
    { label: t.nav.faq, href: '/faq' },
  ];
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid footer-grid--pages">
          <div className="reveal">
            <div className="footer-brand-tile">
              <picture className="logo-picture">
                <source type="image/webp" srcSet={HOSPITAL_INFO.logoWebp} />
                <img src={HOSPITAL_INFO.logo} alt={`${HOSPITAL_INFO.name} logo in ${HOSPITAL_INFO.locality}, ${HOSPITAL_INFO.nearbyCity}, ${HOSPITAL_INFO.region}`} loading="lazy" width="1222" height="1287" />
              </picture>
            </div>
            <p className="footer-name">{t.footer.name}</p>
            <p className={`footer-telugu${t.footer.otherNameLang === 'te' ? ' telugu' : ''}`} lang={t.footer.otherNameLang}>{t.footer.otherName}</p>
            <p className="footer-loc">{t.footer.location}</p>
          </div>
          <div className="reveal">
            <h3>{t.footer.explore}</h3>
            <nav className="footer-nav" aria-label={t.footer.nav}>
              {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
            </nav>
          </div>
          <div className="reveal">
            <h3>{t.pages.allDepartments}</h3>
            <nav className="footer-nav" aria-label={t.pages.allDepartments}>
              {DEPARTMENTS.map((department) => <Link key={department.slug} href={`/services/${department.slug}`}>{department[lang].name}</Link>)}
            </nav>
          </div>
          <div className="footer-connect reveal">
            <h3>{t.footer.connect}</h3>
            <p><a href={TEL}>{t.footer.call(PHONE)}</a></p>
            <p>{t.visit.address}</p>
            <InstagramLink className="footer-instagram">
              <span>{HOSPITAL_INFO.instagramHandle}</span>
            </InstagramLink>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t.footer.disclaimer}</p>
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
