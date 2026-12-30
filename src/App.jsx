import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { INDUSTRIES } from './data/industries';
import { useTheme } from './hooks/useTheme';
import { useGlobalMotion } from './hooks/useGlobalMotion';
import { Navbar } from './components/Navbar';
import { CanvasStage } from './components/CanvasStage';
import { Footer } from './components/Footer';
import { IndustryOverlay } from './components/IndustryOverlay';
import { ToastStack } from './components/ToastStack';
import { Opener } from './components/Opener';
import { CharacterGuide } from './components/CharacterGuide';
import { HomeIdleCharacter } from './components/HomeIdleCharacter';
import { HiringEnquiryModal } from './components/modals/HiringEnquiryModal';
import { InternalApplyModal } from './components/modals/InternalApplyModal';
import { CareerApplyModal } from './components/modals/CareerApplyModal';
import { HomePage } from './pages/HomePage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ServicesPage } from './pages/ServicesPage';
import { ClientsPage } from './pages/ClientsPage';
import { CareersPage } from './pages/CareersPage';

export default function App() {
  const prefersReducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  const [activePage, setActivePage] = useState('home');
  const [industryIndex, setIndustryIndex] = useState(0);
  const [detailOpen, setDetailOpen] = useState(false);
  const [curtainActive, setCurtainActive] = useState(false);
  const [openerState, setOpenerState] = useState({ show: false, wipeUp: false });
  const openerPlayedRef = useRef(false);

  const [heOpen, setHeOpen] = useState(false);
  const [iaOpen, setIaOpen] = useState(false);
  const [careerModal, setCareerModal] = useState({ open: false, job: null, originPoint: null });
  const [isGuideExplaining, setIsGuideExplaining] = useState(false);

  const [toasts, setToasts] = useState([]);
  const toastIdRef = useRef(0);

  const { theme, toggleTheme, wipeState } = useTheme();
  useGlobalMotion(activePage, prefersReducedMotion);

  const dismissToast = useCallback(
    (id) => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, prefersReducedMotion ? 0 : 260);
    },
    [prefersReducedMotion]
  );

  const addToast = useCallback(
    (msg, type = 'info') => {
      if (!msg) return;
      const id = ++toastIdRef.current;
      setToasts((prev) => [...prev.slice(-2), { id, msg, type, leaving: false }]);
      setTimeout(() => dismissToast(id), 4300);
    },
    [dismissToast]
  );

  const fadeTransition = useCallback(
    (fn) => {
      if (prefersReducedMotion) {
        fn();
        return;
      }
      setCurtainActive(true);
      setTimeout(() => {
        fn();
        requestAnimationFrame(() => setCurtainActive(false));
      }, 380);
    },
    [prefersReducedMotion]
  );

  const runIndustriesOpener = useCallback(() => {
    if (openerPlayedRef.current || prefersReducedMotion) return;
    openerPlayedRef.current = true;
    setOpenerState({ show: true, wipeUp: false });
    setTimeout(() => setOpenerState({ show: true, wipeUp: true }), 1050);
    setTimeout(() => setOpenerState({ show: false, wipeUp: true }), 1950);
  }, [prefersReducedMotion]);

  const closeIndustryPage = useCallback(() => {
    fadeTransition(() => {
      setDetailOpen(false);
      const ind = INDUSTRIES[industryIndex];
      document.documentElement.style.setProperty('--ind-accent', ind.accent);
      document.documentElement.style.setProperty('--beam-color', ind.accent);
    });
  }, [fadeTransition, industryIndex]);

  const openIndustryPage = useCallback(
    (idx) => {
      const targetIdx = ((idx % INDUSTRIES.length) + INDUSTRIES.length) % INDUSTRIES.length;
      fadeTransition(() => {
        setIndustryIndex(targetIdx);
        setDetailOpen(true);
      });
    },
    [fadeTransition]
  );

  const navigateTo = useCallback(
    (target) => {
      if (detailOpen) {
        setDetailOpen(false);
      }
      setActivePage(target);
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      if (target === 'industries') {
        runIndustriesOpener();
      }
    },
    [detailOpen, runIndustriesOpener]
  );

  // Sync body classes for page background & modal/overlay scroll lock
  useEffect(() => {
    document.body.classList.toggle('page-industries', activePage === 'industries');
    document.body.classList.toggle('page-clients', activePage === 'clients');
    document.body.classList.toggle('page-careers', activePage === 'careers');
    document.body.classList.toggle('page-services', activePage === 'services');
  }, [activePage]);

  useEffect(() => {
    const locked = detailOpen || heOpen || iaOpen || careerModal.open;
    document.body.classList.toggle('detail-open', locked);
  }, [detailOpen, heOpen, iaOpen, careerModal.open]);

  return (
    <>
      <div className="grain-layer" aria-hidden="true"></div>
      <div className={`black-curtain${curtainActive ? ' active' : ''}`} id="blackCurtain" aria-hidden="true"></div>
      <div
        className={`theme-wipe-overlay${wipeState.active ? ' active' : ''}`}
        id="themeWipeOverlay"
        aria-hidden="true"
        style={{
          background: wipeState.bg,
          '--wipe-x': wipeState.x,
          '--wipe-y': wipeState.y,
        }}
      ></div>

      <Opener show={openerState.show} wipeUp={openerState.wipeUp} />

      <Navbar activePage={activePage} onNavigate={navigateTo} theme={theme} onToggleTheme={toggleTheme} />

      <CanvasStage
        activePage={activePage}
        detailOpen={detailOpen}
        theme={theme}
        onNavigate={navigateTo}
        prefersReducedMotion={prefersReducedMotion}
      />

      <HomePage
        active={activePage === 'home'}
        onNavigate={navigateTo}
        onOpenIndustry={openIndustryPage}
        onOpenHiringEnquiry={() => setHeOpen(true)}
      />

      <IndustriesPage
        active={activePage === 'industries'}
        detailOpen={detailOpen}
        selectedIndex={industryIndex}
        onSelectIndex={(idx) => setIndustryIndex(((idx % INDUSTRIES.length) + INDUSTRIES.length) % INDUSTRIES.length)}
        onOpenIndustry={openIndustryPage}
        prefersReducedMotion={prefersReducedMotion}
      />

      <ClientsPage
        active={activePage === 'clients'}
        onNavigate={navigateTo}
        prefersReducedMotion={prefersReducedMotion}
      />

      <CareersPage
        active={activePage === 'careers'}
        onOpenApplyModal={(job, originPoint) => setCareerModal({ open: true, job, originPoint })}
        prefersReducedMotion={prefersReducedMotion}
      />

      <ServicesPage
        active={activePage === 'services'}
        onOpenHiringEnquiry={() => setHeOpen(true)}
        onOpenResumeModal={() => setIaOpen(true)}
        prefersReducedMotion={prefersReducedMotion}
      />

      <HiringEnquiryModal open={heOpen} onClose={() => setHeOpen(false)} onToast={addToast} />

      <InternalApplyModal open={iaOpen} onClose={() => setIaOpen(false)} onToast={addToast} />

      <CareerApplyModal
        open={careerModal.open}
        job={careerModal.job}
        originPoint={careerModal.originPoint}
        onClose={() => setCareerModal((prev) => ({ ...prev, open: false }))}
        onNavigateHomeContact={() => {
          navigateTo('home');
          setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 80);
        }}
        onToast={addToast}
        prefersReducedMotion={prefersReducedMotion}
      />

      <Footer
        onNavigate={navigateTo}
        onOpenIndustry={openIndustryPage}
        prefersReducedMotion={prefersReducedMotion}
      />

      <ToastStack toasts={toasts} onDismiss={dismissToast} />

      <CharacterGuide
        activePage={activePage}
        industryIndex={industryIndex}
        hidden={detailOpen || careerModal.open || heOpen || iaOpen}
        onOpenHiringEnquiry={() => setHeOpen(true)}
        onNavigate={navigateTo}
        onExplainingChange={setIsGuideExplaining}
        prefersReducedMotion={prefersReducedMotion}
      />

      <HomeIdleCharacter
        activePage={activePage}
        isExplaining={isGuideExplaining}
        isUsingForm={detailOpen || careerModal.open || heOpen || iaOpen}
        prefersReducedMotion={prefersReducedMotion}
      />

      <IndustryOverlay
        open={detailOpen}
        industryIndex={industryIndex}
        onClose={closeIndustryPage}
        onOpenIndustry={openIndustryPage}
        onNavigate={navigateTo}
        prefersReducedMotion={prefersReducedMotion}
      />
    </>
  );
}
