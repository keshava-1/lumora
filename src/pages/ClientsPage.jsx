import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BOOKSHELF_CLIENTS, CLIENT_LOGOS } from '../data/clients';

const PARTNER_AVATARS = [
  { code: 'CS', name: 'CareerStaff Unlimited', col: '#0d9488' },
  { code: 'QG', name: 'Quest Global', col: '#a21caf' },
  { code: 'SC', name: 'State of South Carolina', col: '#2563eb' },
  { code: 'DE', name: 'State of Delaware', col: '#0891b2' },
  { code: 'RA', name: 'Rite Aid', col: '#e11d48' },
  { code: 'GN', name: 'Genesis', col: '#ea580c' },
];

export function ClientsPage({ active, onNavigate, prefersReducedMotion }) {
  const deckRef = useRef(null);
  const heroMediaRef = useRef(null);
  const [curIdx, setCurIdx] = useState(0);
  const [tilt, setTilt] = useState({ tx: 0, ty: 0 });
  const [hovering, setHovering] = useState(false);
  const openedRef = useRef(false);
  const [openingPhase, setOpeningPhase] = useState(false);
  const dragStartRef = useRef(null);
  const draggedRef = useRef(false);
  const [deckWidth, setDeckWidth] = useState(900);

  const n = BOOKSHELF_CLIENTS.length;

  const go = useCallback((idx) => {
    setCurIdx(((idx % n) + n) % n);
  }, [n]);

  useEffect(() => {
    const updateWidth = () => {
      if (deckRef.current && deckRef.current.clientWidth > 0) {
        setDeckWidth(deckRef.current.clientWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    requestAnimationFrame(() => {
      if (deckRef.current && deckRef.current.clientWidth > 0) {
        setDeckWidth(deckRef.current.clientWidth);
      }
    });
    if (!prefersReducedMotion && !openedRef.current) {
      openedRef.current = true;
      setOpeningPhase(true);
      const id = setTimeout(() => setOpeningPhase(false), 150);
      return () => clearTimeout(id);
    }
  }, [active, prefersReducedMotion]);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') go(curIdx - 1);
      if (e.key === 'ArrowRight') go(curIdx + 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, curIdx, go]);

  useEffect(() => {
    if (!active || prefersReducedMotion) return;
    const id = setInterval(() => {
      if (
        !hovering &&
        !document.hidden &&
        !document.activeElement?.matches('#deck button,.client-stack-nav button:focus-visible')
      ) {
        setCurIdx((prev) => (prev + 1) % n);
      }
    }, 2800);
    return () => clearInterval(id);
  }, [active, hovering, prefersReducedMotion, n]);

  useEffect(() => {
    const onPointerUp = (e) => {
      if (dragStartRef.current === null) return;
      const d = e.clientX - dragStartRef.current;
      dragStartRef.current = null;
      if (Math.abs(d) > 40) {
        draggedRef.current = true;
        setCurIdx((prev) => (((prev + (d < 0 ? 1 : -1)) % n) + n) % n);
      }
    };
    window.addEventListener('pointerup', onPointerUp);
    return () => window.removeEventListener('pointerup', onPointerUp);
  }, [n]);

  const handleHeroMediaMove = (e) => {
    if (prefersReducedMotion || !heroMediaRef.current) return;
    const r = heroMediaRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    heroMediaRef.current.style.transform = `perspective(1000px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg)`;
  };

  const handleHeroMediaLeave = () => {
    if (heroMediaRef.current) heroMediaRef.current.style.transform = '';
  };

  const step = Math.min(105, deckWidth / 9);

  return (
    <div className={`page-view${active ? ' active' : ''}`} id="view-clients">
      <section className="clients-hero-stage" aria-label="Lumora Clients Hero">
        <div className="showcase-gridlines" aria-hidden="true"></div>
        <div className="giant-bg-text" style={{ opacity: 0.45 }} aria-hidden="true">PARTNERS</div>
        <div className="clients-hero-inner">
          <div>
            <div className="industry-index" style={{ color: 'var(--bg-accent)' }}>
              Client Portfolio &middot; 12 Featured Partners
            </div>
            <h1 className="home-h1 hc-shimmer-title" style={{ color: '#ffffff' }}>
              Trusted by <em>industry leaders.</em>
            </h1>
            <p className="home-lead" style={{ marginTop: '18px', color: 'rgba(244,239,230,0.82)' }}>
              Lumora partners with multi-state healthcare systems, senior care networks, global engineering enterprises, and state government agencies to deliver credentialed contract, contract-to-direct, and permanent talent.
            </p>
            <div className="hc-avatar-group" aria-label="Featured partner organizations">
              <div className="hc-avatars">
                {PARTNER_AVATARS.map((p) => (
                  <span key={p.code} className="hc-avatar" style={{ '--av-col': p.col }} title={p.name}>
                    {p.code}
                  </span>
                ))}
              </div>
              <span className="hc-avatar-caption">200+ active enterprise &amp; healthcare clients</span>
            </div>
            <div className="home-cta-row">
              <button
                type="button"
                className="btn-primary hc-venom-btn"
                onClick={() => {
                  onNavigate('home');
                  setTimeout(() => document.getElementById('hiring-enquiry')?.scrollIntoView({ behavior: 'smooth' }), 80);
                }}
              >
                <span>Partner With Lumora</span>
                <span className="hc-arrow" aria-hidden="true">&rarr;</span>
              </button>
              <a href="mailto:hr@lumora.com" className="btn-ghost hc-learn-btn" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.28)' }}>
                hr@lumora.com
              </a>
            </div>
          </div>
          <div
            className="clients-hero-media framed"
            ref={heroMediaRef}
            onPointerMove={handleHeroMediaMove}
            onPointerLeave={handleHeroMediaLeave}
          >
            <img src="assets/our-clients.jpg" alt="Lumora Client Partnerships" />
          </div>
        </div>
      </section>

      <div className="clients-logo-marquee" aria-label="Client partners marquee">
        <div className="clients-logo-track" id="clientsLogoTrack">
          {[0, 1].map((dup) =>
            CLIENT_LOGOS.map((cl) => (
              <div className="client-logo-pill" key={`${dup}-${cl.name}`} aria-hidden={dup === 1}>
                <img src={cl.dataUrl || cl.img} alt={cl.name} />
              </div>
            ))
          )}
        </div>
      </div>

      <section className="client-stack-section" id="clientsBookshelfSection" aria-label="Our Clients">
        <div className="client-stack-glow" aria-hidden="true"></div>
        <h2 className="client-stack-title">Our Clients</h2>
        <div
          id="deck"
          ref={deckRef}
          onPointerEnter={() => setHovering(true)}
          onPointerLeave={() => {
            setHovering(false);
            setTilt({ tx: 0, ty: 0 });
          }}
          onPointerDown={(e) => {
            dragStartRef.current = e.clientX;
            draggedRef.current = false;
          }}
          onPointerMove={(e) => {
            if (prefersReducedMotion || !deckRef.current) return;
            const r = deckRef.current.getBoundingClientRect();
            if (!r.width || !r.height) return;
            setTilt({
              tx: ((e.clientX - r.left) / r.width - 0.5) * 16,
              ty: -((e.clientY - r.top) / r.height - 0.5) * 12,
            });
          }}
        >
          {BOOKSHELF_CLIENTS.map((cl, i) => {
            let o = (((i - curIdx) % n) + n) % n;
            if (o > n / 2) o -= n;
            const a = Math.abs(o);
            const front = o === 0;
            const transform = openingPhase
              ? 'translateY(80px) scale(.8)'
              : `translate3d(${o * step}px,${a * a * 4}px,${-a * 110}px) rotateY(${-o * 9 + (front ? tilt.tx : 0)}deg) rotateX(${front ? tilt.ty : 0}deg) rotateZ(${o * 2.5}deg)`;
            return (
              <button
                key={cl.name}
                type="button"
                className={`c${front ? ' on' : ''}`}
                style={{
                  '--c': cl.col,
                  ...(cl.logoBg ? { '--logo-bg': cl.logoBg } : {}),
                  transform,
                  zIndex: 20 - a,
                  filter: `brightness(${1 - a * 0.15})`,
                  opacity: a > 3 ? 0 : 1,
                }}
                onClick={() => {
                  if (!draggedRef.current) go(i);
                }}
              >
                {cl.logo && (
                  <span className="c-logo">
                    <img src={cl.logo} alt={`${cl.name} logo`} loading="lazy" />
                  </span>
                )}
                <span className="c-foot">
                  <span className="c-name">{cl.name}</span>
                  <small>Lumora client</small>
                </span>
              </button>
            );
          })}
        </div>
        <nav className="client-stack-nav" aria-label="Client card stack navigation">
          <button type="button" id="prev" aria-label="Previous client" onClick={() => go(curIdx - 1)}>
            &lsaquo;
          </button>
          <span id="num" key={curIdx} className="hc-num-pop" aria-live="polite">{`${curIdx + 1} / ${n}`}</span>
          <button type="button" id="next" aria-label="Next client" onClick={() => go(curIdx + 1)}>
            &rsaquo;
          </button>
        </nav>
      </section>

      <div className="surface-wrap">
        <section className="container" aria-label="Client Voices and Impact">
          <div className="eyebrow-row"><span>Client Voices</span><hr className="rule in" /><span>Testimonials</span></div>
          <div className="services-grid">
            <article className="service-card framed home-quote-card">
              <div className="quote-top-row">
                <div className="service-num">01 / IT SECTOR</div>
                <span className="quote-mark" aria-hidden="true">&ldquo;</span>
              </div>
              <p className="quote-body">&ldquo;Lumora has been my go-to partner for staffing solutions in the IT sector. Their professional and knowledgeable team understands my needs and consistently delivers top-tier candidates.&rdquo;</p>
              <div className="quote-author">
                <span className="quote-avatar" aria-hidden="true">VT</span>
                <div><h3>Viveklove Tina</h3><span className="quote-role">IT Staffing Partner</span></div>
              </div>
            </article>
            <article className="service-card framed home-quote-card">
              <div className="quote-top-row">
                <div className="service-num">02 / HEALTHCARE</div>
                <span className="quote-mark" aria-hidden="true">&ldquo;</span>
              </div>
              <p className="quote-body">&ldquo;Our company&rsquo;s partnership with Lumora has been a defining factor in our success. Their focus on quality and professionalism is evident in their healthcare staffing solutions.&rdquo;</p>
              <div className="quote-author">
                <span className="quote-avatar" aria-hidden="true">PB</span>
                <div><h3>Pam Butler</h3><span className="quote-role">Healthcare Operations</span></div>
              </div>
            </article>
            <article className="service-card framed home-quote-card">
              <div className="quote-top-row">
                <div className="service-num">03 / EMERGENCY PHYSICIAN</div>
                <span className="quote-mark" aria-hidden="true">&ldquo;</span>
              </div>
              <p className="quote-body">&ldquo;Lumora&rsquo;s expertise in emergency physician staffing has been a lifesaver for our medical facility. Their quick response and dedication ensure our patients receive top care.&rdquo;</p>
              <div className="quote-author">
                <span className="quote-avatar" aria-hidden="true">AL</span>
                <div><h3>Ashik Ladka</h3><span className="quote-role">Medical Facility Director</span></div>
              </div>
            </article>
          </div>

          <div className="eyebrow-row" style={{ marginTop: '56px' }}><span>Client Impact</span><hr className="rule in" /><span>Facts &amp; Figures</span></div>
          <div className="home-facts-strip framed">
            <div className="home-fact-item">
              <div className="stat-val" data-count-to="200">200+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="home-fact-item">
              <div className="stat-val" data-count-to="350">350+</div>
              <div className="stat-label">Current Openings</div>
            </div>
            <div className="home-fact-item">
              <div className="stat-val" data-count-to="600">600+</div>
              <div className="stat-label">Placed</div>
            </div>
            <div className="home-fact-item">
              <div className="stat-val" data-count-to="20">20+</div>
              <div className="stat-label">Years of Experience</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
