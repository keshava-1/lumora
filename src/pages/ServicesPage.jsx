import React, { useCallback, useEffect, useRef, useState } from 'react';

const AUDIENCE_COPY = {
  employers: {
    title: 'For Employers',
    intro: 'We help you find and place talent that supports your growth.',
  },
  seekers: {
    title: 'For Job Seekers',
    intro: 'Your guide to opportunities that match your skills, goals and values.',
  },
};

export function ServicesPage({ active, onOpenHiringEnquiry, onOpenResumeModal, prefersReducedMotion }) {
  const viewRef = useRef(null);
  const [audienceTab, setAudienceTab] = useState('employers');
  const [textSwapping, setTextSwapping] = useState(false);

  const revealVisible = useCallback(() => {
    const view = viewRef.current;
    if (!view) return;
    const riseEls = view.querySelectorAll('.srv-rise');
    if (prefersReducedMotion) {
      riseEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const vh = window.innerHeight || 800;
    riseEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.94) el.classList.add('is-visible');
    });
  }, [prefersReducedMotion]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const riseEls = Array.from(view.querySelectorAll('.srv-rise'));

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      riseEls.forEach((el) => io.observe(el));
      return () => io.disconnect();
    } else {
      riseEls.forEach((el) => el.classList.add('is-visible'));
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (active) {
      requestAnimationFrame(revealVisible);
    }
  }, [active, audienceTab, revealVisible]);

  const handleTabSwitch = (tab) => {
    if (tab === audienceTab) return;
    if (prefersReducedMotion) {
      setAudienceTab(tab);
      return;
    }
    setTextSwapping(true);
    setTimeout(() => {
      setAudienceTab(tab);
      setTextSwapping(false);
    }, 150);
  };

  const handleCardMove = (e) => {
    if (prefersReducedMotion) return;
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const lx = e.clientX - r.left;
    const ly = e.clientY - r.top;
    const px = lx / r.width - 0.5;
    const py = ly / r.height - 0.5;
    card.style.setProperty('--mx', `${lx}px`);
    card.style.setProperty('--my', `${ly}px`);
    card.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleCardLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <div className={`page-view${active ? ' active' : ''}`} id="view-services" ref={viewRef}>
      <section className="services-hero-stage" aria-label="Lumora Services Hero">
        <div className="showcase-gridlines" aria-hidden="true"></div>
        <div className="srv-galaxy-glow" aria-hidden="true"></div>
        <div className="giant-bg-text" style={{ opacity: 0.42 }} aria-hidden="true">SERVICES</div>
        <div className="services-hero-inner">
          <div className="industry-index" style={{ color: 'var(--bg-accent)' }}>
            Lumora Staffing &amp; Recruitment
          </div>
          <h1 className="home-h1 hc-shimmer-title" style={{ color: '#ffffff', maxWidth: '18ch' }}>
            Services that connect <em>people and work</em>
          </h1>
          <div className="home-cta-row" style={{ marginTop: '28px' }}>
            <button type="button" className="btn-primary hc-venom-btn" id="srvShareReqBtn" onClick={onOpenHiringEnquiry}>
              <span>Share your requirements</span>
              <span className="hc-arrow" aria-hidden="true">&rarr;</span>
            </button>
            <button
              type="button"
              className="btn-ghost hc-learn-btn"
              id="srvUploadResumeBtn"
              style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.28)' }}
              onClick={onOpenResumeModal}
            >
              <span>Upload your resume</span>
              <span className="hc-arrow" aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </div>
      </section>

      <div className="surface-wrap">
        <section className="container" aria-label="Hiring Services">
          <div className="eyebrow-row"><span>Hiring Services</span><hr className="rule in" /><span>Engagement Models</span></div>
          <div className="section-head">
            <h2 className="section-title">Hiring Services</h2>
            <p className="section-sub">Three structured engagement models built for speed, technical validation, and long-term retention.</p>
          </div>
          <div className="srv-glass-grid cols-3">
            <article
              className="srv-glass-card framed srv-rise hc-spotlight-card"
              style={{ '--card-accent': '#2dd4bf' }}
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
            >
              <div className="srv-card-top-row">
                <div className="srv-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><polyline points="12 7 12 12 15 14" /></svg>
                </div>
                <span className="srv-step-tag">01 / CONTRACT</span>
              </div>
              <h3 className="srv-card-title">Contract</h3>
              <p className="srv-card-desc">Professionals for short-term projects, temporary needs or longer assignments.</p>
            </article>
            <article
              className="srv-glass-card framed srv-rise hc-spotlight-card"
              style={{ '--card-accent': '#ff4d00' }}
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
            >
              <div className="srv-card-top-row">
                <div className="srv-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 0 1 4-4h14" /><polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 0 1-4 4H3" /></svg>
                </div>
                <span className="srv-step-tag">02 / EVALUATION</span>
              </div>
              <h3 className="srv-card-title">Contract-to-Direct</h3>
              <p className="srv-card-desc">Candidates start on contract and may move to permanent roles.</p>
            </article>
            <article
              className="srv-glass-card framed srv-rise hc-spotlight-card"
              style={{ '--card-accent': '#3b82f6' }}
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
            >
              <div className="srv-card-top-row">
                <div className="srv-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></svg>
                </div>
                <span className="srv-step-tag">03 / PERMANENT</span>
              </div>
              <h3 className="srv-card-title">Direct</h3>
              <p className="srv-card-desc">Permanent, full-time hiring.</p>
            </article>
          </div>

          <div className="eyebrow-row" style={{ marginTop: '64px' }}><span>How We Partner</span><hr className="rule in" /><span>Employers &amp; Job Seekers</span></div>
          <div className="srv-toggle-head">
            <div className={`hc-text-swap${textSwapping ? ' is-swapping' : ''}`}>
              <h2 className="section-title" id="srvAudienceHeading">{AUDIENCE_COPY[audienceTab].title}</h2>
              <p className="section-sub" id="srvAudienceIntro" style={{ marginTop: '8px' }}>
                {AUDIENCE_COPY[audienceTab].intro}
              </p>
            </div>
            <div className="srv-toggle" id="srvAudienceToggle" data-active={audienceTab} role="tablist" aria-label="Select audience">
              <span className="srv-toggle-thumb" aria-hidden="true"></span>
              <button
                type="button"
                className={audienceTab === 'employers' ? 'active' : ''}
                data-srv-tab="employers"
                role="tab"
                aria-selected={audienceTab === 'employers'}
                onClick={() => handleTabSwitch('employers')}
              >
                For Employers
              </button>
              <button
                type="button"
                className={audienceTab === 'seekers' ? 'active' : ''}
                data-srv-tab="seekers"
                role="tab"
                aria-selected={audienceTab === 'seekers'}
                onClick={() => handleTabSwitch('seekers')}
              >
                For Job Seekers
              </button>
            </div>
          </div>

          <div className={`srv-panel${audienceTab === 'employers' ? ' active' : ''}`} id="srvPanelEmployers" role="tabpanel">
            <div className="srv-glass-grid">
              <article className="srv-glass-card framed srv-rise hc-spotlight-card" onPointerMove={handleCardMove} onPointerLeave={handleCardLeave}>
                <div className="srv-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg></div>
                <h3 className="srv-card-title">Industry expertise</h3>
                <p className="srv-card-desc">Recruiters who know sectors such as healthcare, technology and finance.</p>
              </article>
              <article className="srv-glass-card framed srv-rise hc-spotlight-card" onPointerMove={handleCardMove} onPointerLeave={handleCardLeave}>
                <div className="srv-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" /><line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" /><line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" /><line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="17" y1="16" x2="23" y2="16" /></svg></div>
                <h3 className="srv-card-title">Tailored hiring</h3>
                <p className="srv-card-desc">Permanent, temporary or executive roles.</p>
              </article>
              <article className="srv-glass-card framed srv-rise hc-spotlight-card" onPointerMove={handleCardMove} onPointerLeave={handleCardLeave}>
                <div className="srv-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="3" /><circle cx="5" cy="19" r="3" /><circle cx="19" cy="19" r="3" /><line x1="10.5" y1="7.5" x2="6.5" y2="16.5" /><line x1="13.5" y1="7.5" x2="17.5" y2="16.5" /><line x1="8" y1="19" x2="16" y2="19" /></svg></div>
                <h3 className="srv-card-title">Talent network</h3>
                <p className="srv-card-desc">A wide pool of skilled professionals.</p>
              </article>
              <article className="srv-glass-card framed srv-rise hc-spotlight-card" onPointerMove={handleCardMove} onPointerLeave={handleCardLeave}>
                <div className="srv-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg></div>
                <h3 className="srv-card-title">Time and cost</h3>
                <p className="srv-card-desc">A streamlined process so you can focus on your business.</p>
              </article>
              <article className="srv-glass-card framed srv-rise hc-spotlight-card" onPointerMove={handleCardMove} onPointerLeave={handleCardLeave}>
                <div className="srv-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg></div>
                <h3 className="srv-card-title">Diversity and inclusion</h3>
                <p className="srv-card-desc">Hiring that supports varied teams.</p>
              </article>
              <article className="srv-glass-card framed srv-rise hc-spotlight-card" onPointerMove={handleCardMove} onPointerLeave={handleCardLeave}>
                <div className="srv-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg></div>
                <h3 className="srv-card-title">Communication</h3>
                <p className="srv-card-desc">Updates from consultation to after placement.</p>
              </article>
              <article className="srv-glass-card framed srv-rise hc-spotlight-card" onPointerMove={handleCardMove} onPointerLeave={handleCardLeave}>
                <div className="srv-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg></div>
                <h3 className="srv-card-title">After placement</h3>
                <p className="srv-card-desc">Help settling in new hires.</p>
              </article>
            </div>
          </div>

          <div className={`srv-panel${audienceTab === 'seekers' ? ' active' : ''}`} id="srvPanelSeekers" role="tabpanel">
            <div className="srv-glass-grid">
              <article className="srv-glass-card framed srv-rise hc-spotlight-card" onPointerMove={handleCardMove} onPointerLeave={handleCardLeave}>
                <div className="srv-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg></div>
                <h3 className="srv-card-title">Career exploration</h3>
                <p className="srv-card-desc">A personal approach to your experience and goals.</p>
              </article>
              <article className="srv-glass-card framed srv-rise hc-spotlight-card" onPointerMove={handleCardMove} onPointerLeave={handleCardLeave}>
                <div className="srv-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg></div>
                <h3 className="srv-card-title">Opportunities</h3>
                <p className="srv-card-desc">Roles across many industries.</p>
              </article>
              <article className="srv-glass-card framed srv-rise hc-spotlight-card" onPointerMove={handleCardMove} onPointerLeave={handleCardLeave}>
                <div className="srv-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg></div>
                <h3 className="srv-card-title">Guidance</h3>
                <p className="srv-card-desc">Help from resume to interview.</p>
              </article>
              <article className="srv-glass-card framed srv-rise hc-spotlight-card" onPointerMove={handleCardMove} onPointerLeave={handleCardLeave}>
                <div className="srv-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg></div>
                <h3 className="srv-card-title">Updates</h3>
                <p className="srv-card-desc">Application status, interview feedback and market insights.</p>
              </article>
              <article className="srv-glass-card framed srv-rise hc-spotlight-card" onPointerMove={handleCardMove} onPointerLeave={handleCardLeave}>
                <div className="srv-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg></div>
                <h3 className="srv-card-title">Development</h3>
                <p className="srv-card-desc">Career tools, insights and training.</p>
              </article>
              <article className="srv-glass-card framed srv-rise hc-spotlight-card" onPointerMove={handleCardMove} onPointerLeave={handleCardLeave}>
                <div className="srv-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg></div>
                <h3 className="srv-card-title">Long-term support</h3>
                <p className="srv-card-desc">Mentoring, workshops and ongoing learning.</p>
              </article>
            </div>
          </div>

          <div className="srv-cta-band framed srv-rise" style={{ marginTop: '64px' }}>
            <div>
              <div className="industry-index" style={{ color: 'var(--bg-accent)', marginBottom: '6px' }}>Connect with Lumora</div>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.4rem)' }}>Ready to discuss your next hire or role?</h2>
            </div>
            <div className="srv-cta-links">
              <a href="tel:+13322557171" className="btn-primary hc-venom-btn">(332) 255-7171</a>
              <a href="mailto:hr@lumora.com" className="btn-ghost hc-learn-btn">hr@lumora.com</a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
