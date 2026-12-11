import { type PointerEvent as ReactPointerEvent, type ReactNode, useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Clock3, HeartPulse, Instagram, MapPin, Menu, Phone, X } from 'lucide-react';
import { GOOGLE_REVIEWS, HOSPITAL_ADDRESS_DISPLAY, HOSPITAL_DIRECTIONS, HOSPITAL_INFO, HOSPITAL_TEL } from '@/lib/hospital';
import { LanguageToggle, useLanguage } from '@/lib/i18n';
import { Link, useLocation } from 'wouter';

export const HOSPITAL = HOSPITAL_INFO.name;
export const TELUGU = HOSPITAL_INFO.teluguName;
export const PHONE = HOSPITAL_INFO.phone;
export const TEL = HOSPITAL_TEL;
export const DIRECTIONS = HOSPITAL_DIRECTIONS;
export const ADDRESS = HOSPITAL_ADDRESS_DISPLAY;
export { GOOGLE_REVIEWS };

export function Logo({ className = '' }: { className?: string }) {
  return (
    <picture className="logo-picture">
      <source type="image/webp" srcSet={HOSPITAL_INFO.logoWebp} />
      <img className={className} src={HOSPITAL_INFO.logo} alt={`${HOSPITAL_INFO.name} logo in ${HOSPITAL_INFO.locality}, ${HOSPITAL_INFO.nearbyCity}, ${HOSPITAL_INFO.region}`} width="1222" height="1287" />
    </picture>
  );
}

export function Icon({ name, className = '' }: { name: 'check' | 'heart' | 'clock' | 'pin' | 'arrow' | 'down' | 'phone' | 'external' | 'instagram'; className?: string }) {
  const props = { className: `icon ${className}`, 'aria-hidden': true as const };
  if (name === 'check') return <Check {...props} />;
  if (name === 'heart') return <HeartPulse {...props} />;
  if (name === 'clock') return <Clock3 {...props} />;
  if (name === 'pin') return <MapPin {...props} />;
  if (name === 'arrow') return <ArrowRight {...props} />;
  if (name === 'down') return <ArrowDown {...props} />;
  if (name === 'phone') return <Phone {...props} />;
  if (name === 'instagram') return <Instagram {...props} />;
  return <ArrowUpRight {...props} />;
}

export function InstagramLink({ className = '', children }: { className?: string; children?: ReactNode }) {
  const { t } = useLanguage();
  return (
    <a className={className} href={HOSPITAL_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={children ? undefined : t.instagram.aria}>
      <Icon name="instagram" />
      {children}
    </a>
  );
}

export function magneticPointerMove(event: ReactPointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - bounds.left - bounds.width / 2;
  const y = event.clientY - bounds.top - bounds.height / 2;
  event.currentTarget.style.setProperty('--magnet-x', `${x * .1}px`);
  event.currentTarget.style.setProperty('--magnet-y', `${y * .1}px`);
}

export function magneticPointerLeave(event: ReactPointerEvent<HTMLAnchorElement>) {
  event.currentTarget.style.setProperty('--magnet-x', '0px');
  event.currentTarget.style.setProperty('--magnet-y', '0px');
}

// A slim red bar above the header on every page: 24/7 emergency, one tap to call or read more.
export function EmergencyBar() {
  const { t } = useLanguage();
  return (
    <div className="emergency-bar" role="region" aria-label={t.emergencyBar.label}>
      <div className="container emergency-bar-inner">
        <Link className="emergency-bar-link" href="/services/emergency-care">
          <span className="emergency-pulse" aria-hidden="true" />
          <span className="emergency-bar-text">{t.emergencyBar.text}</span>
          <span className="emergency-bar-short">{t.emergencyBar.short}</span>
        </Link>
        <a className="emergency-bar-call" href={TEL} aria-label={t.emergencyBar.callAria(PHONE)}>
          <Icon name="phone" />
          <span className="emergency-bar-call-label">{t.emergencyBar.call}</span>
          <strong>{PHONE}</strong>
        </a>
      </div>
    </div>
  );
}

// Phones only: Call and Directions in thumb reach once the hero's own buttons have scrolled away.
export function MobileActionBar() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroActions = document.querySelector('.hero-actions');
    if (heroActions) {
      const observer = new IntersectionObserver(([entry]) => {
        setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      });
      observer.observe(heroActions);
      return () => observer.disconnect();
    }
    // Inner pages have no hero buttons: show the bar once the visitor has scrolled a little.
    const onScroll = () => setVisible(window.scrollY > 160);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`mobile-action-bar${visible ? ' is-visible' : ''}`} aria-label={t.actionBar.label}>
      <a className="button" href={TEL}><Icon name="phone" />{t.actionBar.call}</a>
      <a className="button button-outline" href={DIRECTIONS} target="_blank" rel="noopener noreferrer"><Icon name="pin" /><span>{t.actionBar.directions}</span></a>
    </nav>
  );
}

const NAV_PATHS = ['/services', '/doctors', '/about', '/gallery', '/reviews', '/faq', '/contact'] as const;

export function Header() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();
  const labels: Record<(typeof NAV_PATHS)[number], string> = {
    '/services': t.nav.services,
    '/doctors': t.nav.doctors,
    '/about': t.pages.about,
    '/gallery': t.nav.gallery,
    '/reviews': t.nav.reviews,
    '/faq': t.nav.faq,
    '/contact': t.nav.visit,
  };
  // A department page counts as Services.
  const isActive = (path: string) => location === path || location.startsWith(`${path}/`);

  useEffect(() => {
    let frame = 0;
    const line = document.querySelector<HTMLElement>('.top-progress');
    // One read and one write per frame; skip frames already queued.
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? window.scrollY / max : 0;
        if (line) line.style.transform = `scaleX(${progress})`;
        setScrolled(window.scrollY > 40);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label={t.header.homeAria}>
          <Logo />
          <span className="brand-copy">
            <span className="brand-name">{HOSPITAL}</span>
          <span className="brand-telugu telugu" lang="te">{TELUGU}</span>
          </span>
        </Link>
        <nav className="nav" aria-label={t.header.mainNav}>
          {NAV_PATHS.map((path) => <Link key={path} className={isActive(path) ? 'active' : ''} href={path} aria-current={isActive(path) ? 'page' : undefined}>{labels[path]}</Link>)}
        </nav>
        <LanguageToggle className="header-lang" />
        <InstagramLink className="header-instagram" />
        <a className="button button-small header-call" href={TEL} aria-label={t.header.callAria(PHONE)}><Icon name="phone" />{t.header.call}</a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="icon" /> : <Menu className="icon" />}
        </button>
      </div>
      <nav className={`mobile-panel ${menuOpen ? 'open' : ''}`} aria-label={t.header.mobileNav}>
        <Link className={`mobile-emergency${location === '/services/emergency-care' ? ' active' : ''}`} href="/services/emergency-care" onClick={closeMenu}>
          <span className="emergency-pulse" aria-hidden="true" />{t.emergencyBar.menu}
        </Link>
        {NAV_PATHS.map((path) => <Link key={path} className={isActive(path) ? 'active' : ''} href={path} onClick={closeMenu} aria-current={isActive(path) ? 'page' : undefined}>{labels[path]}</Link>)}
        <InstagramLink className="mobile-instagram">
          <span>{t.instagram.follow}</span>
        </InstagramLink>
      </nav>
    </header>
  );
}
