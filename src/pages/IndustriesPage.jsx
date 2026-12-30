import React, { useEffect, useRef, useState } from 'react';
import { INDUSTRIES } from '../data/industries';

const HIRING_CHIPS = ['Contract', 'Contract-to-Direct', 'Direct'];

export function IndustriesPage({
  active,
  detailOpen,
  selectedIndex,
  onSelectIndex,
  onOpenIndustry,
  prefersReducedMotion,
}) {
  const safeIdx = (selectedIndex + INDUSTRIES.length) % INDUSTRIES.length;
  const ind = INDUSTRIES[safeIdx];

  const [selectedRole, setSelectedRole] = useState(ind.roles[0].name);
  const [hiringType, setHiringType] = useState('Contract');

  const stageSceneRef = useRef(null);
  const thumbsStripRef = useRef(null);
  const thumbRefs = useRef([]);

  useEffect(() => {
    setSelectedRole(ind.roles[0].name);
  }, [safeIdx, ind.roles]);

  useEffect(() => {
    if (!active) return;
    document.documentElement.style.setProperty('--bg-current', ind.bg);
    document.documentElement.style.setProperty('--bg-deep', ind.deep);
    document.documentElement.style.setProperty('--ind-accent', ind.accent);

    const strip = thumbsStripRef.current;
    const btn = thumbRefs.current[safeIdx];
    if (strip && btn) {
      const left = btn.offsetLeft - strip.clientWidth / 2 + btn.clientWidth / 2;
      strip.scrollTo({ left: Math.max(0, left), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }, [active, safeIdx, ind, prefersReducedMotion]);

  useEffect(() => {
    if (!active || detailOpen || prefersReducedMotion) return;

    const onMouseMove = (e) => {
      const sceneEl = stageSceneRef.current;
      if (!sceneEl) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      sceneEl.style.transform = `rotateY(${nx * 8}deg) rotateX(${-ny * 6}deg)`;
      sceneEl.querySelectorAll('.sprite-layer').forEach((el) => {
        const depth = Number(el.dataset.depth || 16);
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        let pushX = 0;
        let pushY = 0;
        let sc = 1;
        if (dist < 150 && dist > 0.1) {
          const strength = 1 - dist / 150;
          pushX = -(dx / dist) * strength * 18;
          pushY = -(dy / dist) * strength * 18;
          sc = 1 + strength * 0.08;
        }
        const tx = nx * depth + pushX;
        const ty = ny * depth * 0.85 + pushY;
        const rot = nx * (depth * 0.12);
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      });
    };

    const onMouseLeave = () => {
      const sceneEl = stageSceneRef.current;
      if (!sceneEl) return;
      sceneEl.style.transform = '';
      sceneEl.querySelectorAll('.sprite-layer').forEach((el) => {
        el.style.transform = '';
      });
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [active, detailOpen, prefersReducedMotion]);

  const handleEmailRequest = () => {
    const subj = encodeURIComponent(`Lumora Staffing Request — ${ind.name} (${selectedRole})`);
    const body = encodeURIComponent(
      `Hello Lumora Team,\n\nIndustry: ${ind.name}\nRole: ${selectedRole}\nHiring Type: ${hiringType}\n`
    );
    window.location.href = `mailto:hr@lumora.com?subject=${subj}&body=${body}`;
  };

  return (
    <div className={`page-view${active ? ' active' : ''}`} id="view-industries">
      <section className="showcase" id="showcase" aria-label="Industry showcase">
        <div className="showcase-gridlines" aria-hidden="true"></div>
        <div className="giant-bg-text" id="giantBgText" aria-hidden="true">
          {ind.name}
        </div>

        <div className="showcase-grid">
          <div className="showcase-info" id="showcaseInfo">
            <div className="industry-index" id="industryIndex">
              {`${String(safeIdx + 1).padStart(2, '0')} / 09`}
            </div>
            <h2 className="showcase-title" id="showcaseTitle">{ind.name}</h2>
            <p className="showcase-tagline" id="showcaseTagline">{ind.tagline}</p>
            <p className="showcase-desc" id="showcaseDesc">{ind.description}</p>
            <div className="showcase-actions">
              <button
                type="button"
                className="btn-primary"
                id="openDetailBtn"
                onClick={() => onOpenIndustry(safeIdx)}
              >
                Explore industry &rarr;
              </button>
              <a
                href="#all-industries"
                className="btn-ghost"
                style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.28)' }}
              >
                View all nine
              </a>
            </div>
          </div>

          <div className="stage-wrap" id="stageWrap">
            <div className="stage-scene" id="stageScene" ref={stageSceneRef}>
              {ind.sprites.map((sp, i) => {
                const cls = [
                  'sprite-layer',
                  sp.main ? 'is-main' : 'is-float',
                  sp.masked ? 'is-masked' : '',
                ]
                  .filter(Boolean)
                  .join(' ');
                const zIndex = sp.main ? 5 : sp.depth > 0 ? 7 : 3;
                return (
                  <div
                    key={`${ind.slug}-stage-${i}`}
                    className={cls}
                    data-depth={sp.depth ?? (sp.main ? 10 : 24)}
                    data-main={sp.main ? '1' : '0'}
                    style={{
                      left: `${sp.x}%`,
                      top: `${sp.y}%`,
                      width: `${sp.w}%`,
                      height: `${sp.h}%`,
                      zIndex,
                      ...(sp.coin ? { animationDelay: `${sp.coin * 0.9}s` } : {}),
                    }}
                  >
                    <img src={sp.file} alt="" loading="eager" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="showcase-controls" role="region" aria-label="Industry selector">
          <div className="wave-dock-bg" aria-hidden="true">
            <svg className="wave-svg wave-1" viewBox="0 0 1600 120" preserveAspectRatio="none">
              <path d="M0,55 C200,5 380,95 600,55 C820,15 1020,95 1200,55 C1380,15 1480,85 1600,55 L1600,120 L0,120 Z" />
            </svg>
            <svg className="wave-svg wave-2" viewBox="0 0 1600 120" preserveAspectRatio="none">
              <path d="M0,64 C240,98 420,24 680,64 C940,104 1140,22 1380,64 C1480,82 1540,56 1600,64 L1600,120 L0,120 Z" />
            </svg>
          </div>
          <button
            type="button"
            className="arrow-btn"
            id="prevBtn"
            aria-label="Previous industry"
            onClick={() => onSelectIndex(safeIdx - 1)}
          >
            &larr;
          </button>
          <div className="thumbs-strip" id="thumbsStrip" ref={thumbsStripRef}>
            {INDUSTRIES.map((item, idx) => (
              <button
                key={item.slug}
                ref={(el) => {
                  thumbRefs.current[idx] = el;
                }}
                type="button"
                className={`thumb-btn${idx === safeIdx ? ' active' : ''}`}
                title={item.name}
                aria-label={`Select ${item.name}`}
                onClick={() => onSelectIndex(idx)}
              >
                <img src={item.image} alt={item.name} />
                <span className="thumb-meta">{`${String(idx + 1).padStart(2, '0')} · ${item.name}`}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            className="arrow-btn"
            id="nextBtn"
            aria-label="Next industry"
            onClick={() => onSelectIndex(safeIdx + 1)}
          >
            &rarr;
          </button>
        </div>
      </section>

      <div className="surface-wrap">
        <section className="container" style={{ paddingBottom: 0 }} aria-label="Direct staffing request">
          <aside className="glass-panel framed" aria-label="Request staffing">
            <i className="corner tl"></i><i className="corner tr"></i><i className="corner bl"></i><i className="corner br"></i>
            <div className="panel-kicker">Direct Request</div>
            <h3 className="panel-title" id="panelTitle">{`Request ${ind.name} Talent`}</h3>
            <span className="field-label">Select Role</span>
            <div className="chip-group" id="roleChips">
              {ind.roles.map((r) => (
                <button
                  key={r.name}
                  type="button"
                  className={`chip${r.name === selectedRole ? ' active' : ''}`}
                  onClick={() => setSelectedRole(r.name)}
                >
                  {r.name}
                </button>
              ))}
            </div>
            <span className="field-label">Hiring Type</span>
            <div className="chip-group" id="hiringChips">
              {HIRING_CHIPS.map((h) => (
                <button
                  key={h}
                  type="button"
                  className={`chip${hiringType === h ? ' active' : ''}`}
                  data-hiring={h}
                  onClick={() => setHiringType(h)}
                >
                  {h}
                </button>
              ))}
            </div>
            <button type="button" className="keycap-btn" id="emailRequestBtn" onClick={handleEmailRequest}>
              <span>Email Request</span>
              <span style={{ opacity: 0.6 }}>hr@lumora.com</span>
            </button>
            <p className="panel-note">(332) 255-7171 &middot; Hazlet, NJ</p>
          </aside>
        </section>

        <section className="container" id="all-industries" aria-label="All nine industries">
          <div className="eyebrow-row"><span>Lumora — Nine Practices</span><hr className="rule in" /><span>01 / 09</span></div>
          <div className="section-head">
            <h2 className="section-title">All Nine Industries</h2>
            <p className="section-sub">Click any industry card to open its scroll-driven 7-chapter experience, role breakdown, and hiring models.</p>
          </div>
          <div className="cards-grid" id="cardsGrid">
            {INDUSTRIES.map((item, idx) => {
              const numStr = String(idx + 1).padStart(2, '0');
              return (
                <button
                  key={item.slug}
                  type="button"
                  className="ind-card framed with-diagonal-lines"
                  style={{ background: `linear-gradient(155deg, ${item.bg} 0%, ${item.deep} 100%)` }}
                  onClick={() => onOpenIndustry(idx)}
                >
                  <div className="diag-bg"></div>
                  <i className="corner tl"></i><i className="corner tr"></i><i className="corner bl"></i><i className="corner br"></i>
                  <div className="ind-card-media">
                    <img className="ind-card-img" src={item.image} alt={`${item.name} studio scene`} />
                  </div>
                  <div className="ind-card-scrim" aria-hidden="true"></div>
                  <div className="ind-card-top"><span>{numStr}</span><span>Explore &rarr;</span></div>
                  <div>
                    <h3 className="ind-card-title">{item.name}</h3>
                    <p className="ind-card-tagline">{item.tagline}</p>
                    <div className="ind-card-roles">{item.roles.map((r) => r.name).join(' · ')}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <section className="marquee-section" aria-label="Industries marquee">
        <div className="marquee-track" id="marqueeTrack">
          <div className="marquee-group">
            {INDUSTRIES.map((item, idx) => (
              <button
                key={`mq-a-${item.slug}`}
                type="button"
                className={`marquee-item ${idx % 2 === 0 ? 'solid' : 'outline'}`}
                onClick={() => onOpenIndustry(idx)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className="marquee-group" aria-hidden="true">
            {INDUSTRIES.map((item, idx) => (
              <button
                key={`mq-b-${item.slug}`}
                type="button"
                className={`marquee-item ${idx % 2 === 0 ? 'solid' : 'outline'}`}
                onClick={() => onOpenIndustry(idx)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
