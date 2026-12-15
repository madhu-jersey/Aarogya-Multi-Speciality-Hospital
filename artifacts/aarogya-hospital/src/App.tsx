import { type ReactNode, useEffect, useLayoutEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import { Hero } from './components/Hero';
import { Header, MobileActionBar, EmergencyBar } from './components/common';
import { About, Doctors, FAQ, HospitalGallery, OurStory, Reviews, Services, Visit, WhyChooseUs } from './components/Sections';
import { CallBand, DepartmentPage, DepartmentsGrid, PageLayout } from './components/Pages';
import { findDepartment } from './lib/departments';
import { ROUTES, type PageRoute } from './lib/routes';
import { Footer } from './components/Footer';
import { updateSearchMetadata } from './lib/seo';
import { LanguageProvider } from './lib/i18n';
import './index.css';

const queryClient = new QueryClient();

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

// The main content for each page of the site.
function PageContent({ route }: { route: PageRoute }) {
  switch (route.kind) {
    case 'home':
      return (
        <>
          <Hero />
          <About />
          <Services />
          <WhyChooseUs />
          <HospitalGallery />
          <Reviews />
          <Visit />
        </>
      );
    case 'about':
      return <PageLayout route={route} primary={<OurStory />}><WhyChooseUs /><CallBand /></PageLayout>;
    case 'services':
      return <PageLayout route={route} primary={<Services />}><DepartmentsGrid /><CallBand /></PageLayout>;
    case 'department': {
      const department = findDepartment(route.slug ?? '');
      return department ? <><DepartmentPage department={department} route={route} /><CallBand /></> : null;
    }
    case 'doctors':
      return <PageLayout route={route} primary={<Doctors />}><CallBand /></PageLayout>;
    case 'gallery':
      return <PageLayout route={route} primary={<HospitalGallery />}><CallBand /></PageLayout>;
    case 'reviews':
      return <PageLayout route={route} primary={<Reviews />}><CallBand /></PageLayout>;
    case 'contact':
      return <PageLayout route={route} primary={<Visit />} />;
    case 'faq':
      return <PageLayout route={route} primary={<FAQ />}><CallBand /></PageLayout>;
  }
}

// New page, new scroll position: start at the top.
function ScrollToTop() {
  const [location] = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [location]);
  return null;
}

function SearchHead() {
  const [location] = useLocation();
  useEffect(() => {
    updateSearchMetadata(location, import.meta.env.VITE_SITE_URL);
  }, [location]);
  return null;
}

function App() {
  useLayoutEffect(() => {
    const elements = [...document.querySelectorAll('.reveal')];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }
    document.documentElement.classList.add('has-reveal-observer');
    const observer = new IntersectionObserver((entries) => {
      // Stagger elements that enter together, counted per parent so each grid ripples in order.
      const batchIndex = new Map<Element | null, number>();
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry) => {
          const target = entry.target as HTMLElement;
          const index = batchIndex.get(target.parentElement) ?? 0;
          batchIndex.set(target.parentElement, index + 1);
          target.style.setProperty('--reveal-delay', `${Math.min(index * 90, 540)}ms`);
          target.classList.add('is-visible');
          observer.unobserve(target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    elements.forEach((element) => observer.observe(element));
    // Anything rendered later (for example after a language switch) still gets revealed.
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (!(node instanceof HTMLElement)) return;
        [node, ...node.querySelectorAll('.reveal')]
          .filter((element) => element.classList.contains('reveal') && !element.classList.contains('is-visible'))
          .forEach((element) => observer.observe(element));
      }));
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutations.disconnect();
      document.documentElement.classList.remove('has-reveal-observer');
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <SearchHead />
          <ScrollToTop />
          <RoutedErrorBoundary>
            <Switch>
              {ROUTES.map((route) => (
                <Route path={route.path} key={route.path}>
                  <>
                    <div className="top-progress" aria-hidden="true" />
                    <EmergencyBar />
                    <Header />
                    <main className={`page page--${route.kind}`}>
                      <PageContent route={route} />
                    </main>
                    <Footer />
                    <MobileActionBar />
                  </>
                </Route>
              ))}
              <Route component={NotFound} />
            </Switch>
          </RoutedErrorBoundary>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
