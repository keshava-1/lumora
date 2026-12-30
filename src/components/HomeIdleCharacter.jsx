import React, { useEffect, useRef, useState } from 'react';
import '../styles/homeIdleCharacter.css';

const IDLE_ACTIONS = ['wave', 'hop', 'peek', 'spin', 'plane', 'search', 'stretch'];
const ACTION_DURATION_MS = 2400; // < 3 seconds
const INACTIVITY_DOZE_MS = 30000; // 30 seconds

export function HomeIdleCharacter({
  activePage,
  isExplaining,
  isUsingForm,
  prefersReducedMotion,
}) {
  const [currentAction, setCurrentAction] = useState(null);
  const [isDozing, setIsDozing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= 760
  );

  const lastActionRef = useRef(null);
  const lastActivityRef = useRef(Date.now());
  const draggingRef = useRef(false);
  const actionTimerRef = useRef(null);
  const nextIdleTimerRef = useRef(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 760);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Track tab visibility, hover, drag, typing, and mouse wake
  useEffect(() => {
    const markActive = () => {
      lastActivityRef.current = Date.now();
      setIsDozing(false);
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        setIsPaused(true);
        setCurrentAction(null);
      } else {
        setIsPaused(false);
        markActive();
      }
    };

    const onPointerDown = () => {
      draggingRef.current = true;
      setCurrentAction(null);
      markActive();
    };
    const onPointerUp = () => {
      draggingRef.current = false;
      markActive();
    };
    const onMouseMove = () => {
      markActive();
    };
    const onKeyDown = () => {
      setCurrentAction(null);
      markActive();
    };
    const onScroll = () => {
      markActive();
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('keydown', onKeyDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const shouldSuppress =
    activePage !== 'home' ||
    isExplaining ||
    isUsingForm ||
    isPaused ||
    prefersReducedMotion;

  // Cancel any active idle animation immediately when suppressed
  useEffect(() => {
    if (shouldSuppress) {
      setCurrentAction(null);
      setIsDozing(false);
      if (actionTimerRef.current) clearTimeout(actionTimerRef.current);
      if (nextIdleTimerRef.current) clearTimeout(nextIdleTimerRef.current);
    }
  }, [shouldSuppress]);

  // Schedule random idle actions every 8–12s and check 30s inactivity doze
  useEffect(() => {
    if (shouldSuppress || isMobile) return;

    let cancelled = false;

    const scheduleNext = () => {
      const delay = 8000 + Math.random() * 4000; // 8 to 12 seconds
      nextIdleTimerRef.current = setTimeout(() => {
        if (cancelled) return;
        const activeEl = document.activeElement;
        const isTyping =
          activeEl &&
          (activeEl.tagName === 'INPUT' ||
            activeEl.tagName === 'TEXTAREA' ||
            activeEl.tagName === 'SELECT');

        if (draggingRef.current || isTyping) {
          scheduleNext();
          return;
        }

        const idleElapsed = Date.now() - lastActivityRef.current;
        if (idleElapsed >= INACTIVITY_DOZE_MS) {
          setCurrentAction(null);
          setIsDozing(true);
          scheduleNext();
          return;
        }

        setIsDozing(false);
        const candidates = IDLE_ACTIONS.filter((a) => a !== lastActionRef.current);
        const picked = candidates[Math.floor(Math.random() * candidates.length)];
        lastActionRef.current = picked;
        setCurrentAction(picked);

        actionTimerRef.current = setTimeout(() => {
          if (!cancelled) {
            setCurrentAction(null);
            scheduleNext();
          }
        }, ACTION_DURATION_MS);
      }, delay);
    };

    scheduleNext();

    return () => {
      cancelled = true;
      if (actionTimerRef.current) clearTimeout(actionTimerRef.current);
      if (nextIdleTimerRef.current) clearTimeout(nextIdleTimerRef.current);
    };
  }, [shouldSuppress, isMobile]);

  // Don't render on non-Home pages or while the speech bubble is open explaining
  if (activePage !== 'home' || isExplaining || isUsingForm) {
    return null;
  }

  const actorClasses = [
    'home-idle-actor',
    currentAction ? `act-${currentAction}` : '',
    isDozing ? 'is-dozing' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="home-idle-stage" aria-hidden="true">
      <div className={actorClasses}>
        <img src="assets/character.png" alt="" />

        {currentAction === 'plane' && (
          <svg
            className="home-idle-plane"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 2L11 13" />
            <path d="M22 2L15 22L11 13L2 9L22 2Z" />
          </svg>
        )}

        {currentAction === 'search' && (
          <svg
            className="home-idle-lens"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        )}

        {isDozing && (
          <div className="home-idle-zzz">
            <span>z</span>
            <span>z</span>
            <span>Z</span>
          </div>
        )}
      </div>
    </div>
  );
}
