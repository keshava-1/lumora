import { useEffect } from 'react';

export function useGlobalMotion(activePage, prefersReducedMotion) {
  // Material tactile ripple on buttons & filter pills
  useEffect(() => {
    if (prefersReducedMotion) return;
    const handlePointerDown = (e) => {
      const target = e.target.closest('.btn-primary, .btn-ghost, .career-filter-pill');
      if (!target) return;
      const r = target.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const wave = document.createElement('span');
      wave.className = 'md-ripple-wave';
      wave.style.width = `${size}px`;
      wave.style.height = `${size}px`;
      wave.style.left = `${e.clientX - r.left - size / 2}px`;
      wave.style.top = `${e.clientY - r.top - size / 2}px`;
      target.appendChild(wave);
      wave.addEventListener('animationend', () => wave.remove(), { once: true });
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [prefersReducedMotion]);

  // Canvas container scroll fade on Home page
  useEffect(() => {
    const handleScroll = () => {
      const cc = document.getElementById('canvas-container');
      if (!cc) return;
      const h = window.innerHeight || 800;
      const fade = Math.min(1, Math.max(0, (window.scrollY - h * 0.55) / (h * 0.4)));
      cc.style.opacity = String(1 - fade);
      cc.style.pointerEvents = fade >= 0.98 ? 'none' : '';
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Number odometer (.stat-val) & Eyebrow text decode
  useEffect(() => {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

    const statEls = document.querySelectorAll('.stat-val');
    const statObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        statObs.unobserve(el);
        const raw = el.dataset.statRaw || el.textContent.trim();
        el.dataset.statRaw = raw;
        const match = raw.match(/^(\d+)(.*)$/);
        if (!match) return;
        const target = Number(match[1]);
        const suffix = match[2] || '';
        const start = performance.now();
        const dur = 950;
        function tick(now) {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.35 });
    statEls.forEach((el) => statObs.observe(el));

    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const decodeObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        decodeObs.unobserve(el);
        const orig = el.dataset.origText || el.textContent;
        el.dataset.origText = orig;
        if (!orig || orig.length > 36) return;
        let frame = 0;
        const totalFrames = 14;
        const id = setInterval(() => {
          frame++;
          const lock = Math.floor((frame / totalFrames) * orig.length);
          el.textContent = orig.split('').map((ch, i) => {
            if (i < lock || ch === ' ' || ch === '·' || ch === '/') return ch;
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          }).join('');
          if (frame >= totalFrames) {
            clearInterval(id);
            el.textContent = orig;
          }
        }, 26);
      });
    }, { threshold: 0.4 });
    document.querySelectorAll('.eyebrow-row span:first-child').forEach((el) => decodeObs.observe(el));

    return () => {
      statObs.disconnect();
      decodeObs.disconnect();
    };
  }, [activePage, prefersReducedMotion]);
}
