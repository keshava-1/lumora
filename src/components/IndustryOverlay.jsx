import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CHAPTER_NAMES, HIRING_MODELS, INDUSTRIES, INDUSTRY_EXTENDED } from '../data/industries';

function lerp(a, b, t) {
  return a + (b - a) * t;
}
function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

const DUST_MOTES = Array.from({ length: 22 }, (_, i) => {
  const size = (1.5 + (i % 4) * 0.85).toFixed(1);
  return {
    key: i,
    width: `${size}px`,
    height: `${size}px`,
    left: `${(i * 4.5 + (i % 3) * 2.5) % 98}%`,
    top: `${15 + ((i * 11) % 75)}%`,
    dur: `${11 + (i % 6) * 2.3}s`,
    delay: `${-(i * 1.4).toFixed(1)}s`,
    dx: `${(i % 2 === 0 ? 1 : -1) * (10 + (i % 5) * 6)}px`,
    alpha: `${(0.24 + (i % 4) * 0.12).toFixed(2)}`,
  };
});

export function IndustryOverlay({
  open,
  industryIndex,
  onClose,
  onOpenIndustry,
  onNavigate,
  prefersReducedMotion,
}) {
  const overlayRef = useRef(null);
  const scrollTrackRef = useRef(null);
  const visualRigRef = useRef(null);
  const spriteElsRef = useRef([]);
  const [activeChapter, setActiveChapter] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [hudVisible, setHudVisible] = useState(true);
  const [detailHiring, setDetailHiring] = useState('Contract');

  const safeIdx = (industryIndex + INDUSTRIES.length) % INDUSTRIES.length;
  const ind = INDUSTRIES[safeIdx];
  const nextInd = INDUSTRIES[(safeIdx + 1) % INDUSTRIES.length];
  const extData = INDUSTRY_EXTENDED[ind.slug];

  const sp0 = ind.sprites[0] ? ind.sprites[0].file : ind.image;
  const sp1 = ind.sprites[1] ? ind.sprites[1].file : sp0;
  const sp2 = ind.sprites[2] ? ind.sprites[2].file : sp0;
  const sp3 = ind.sprites[3] ? ind.sprites[3].file : sp1;

  const numStr = String(safeIdx + 1).padStart(2, '0');

  const finaleHref = useMemo(() => {
    const subj = encodeURIComponent(`Lumora Enquiry — ${ind.name} (${detailHiring})`);
    const body = encodeURIComponent(
      `Hello Lumora Team,\n\nWe are looking to hire in ${ind.name}.\nHiring Type: ${detailHiring}\n\nRole(s):\nTimeline:\n`
    );
    return `mailto:hr@lumora.com?subject=${subj}&body=${body}`;
  }, [ind.name, detailHiring]);

  const updateDetailScroll = useCallback(() => {
    const overlay = overlayRef.current;
    const track = scrollTrackRef.current;
    if (!overlay || !track || !open || prefersReducedMotion) return;

    const total = Math.max(1, track.offsetHeight - overlay.clientHeight);
    const scrolled = Math.max(0, Math.min(total, overlay.scrollTop));
    const progress = (scrolled / total) * 6;
    const activeIdx = Math.min(6, Math.round(progress));

    setActiveChapter(activeIdx);
    setScrollPct(Math.round((scrolled / total) * 100));
    setHudVisible(overlay.scrollTop <= total + 40);

    if (activeIdx !== 5) {
      document.documentElement.style.setProperty('--beam-color', ind.accent);
    }

    const els = spriteElsRef.current.filter(Boolean);
    const floats = els.filter((el) => el.dataset.main !== '1');
    const mainEl = els.find((el) => el.dataset.main === '1');
    const allForRow = floats.length >= 4 ? floats.slice(0, 4) : [...floats, mainEl].filter(Boolean).slice(0, 4);

    els.forEach((el) => {
      const isMain = el.dataset.main === '1';
      let tx = 0;
      let ty = 0;
      let sc = 1;
      let op = 1;

      if (isMain) {
        if (progress <= 1) {
          const t = clamp01(progress);
          tx = lerp(16, 0, t);
          sc = lerp(1.06, 1.0, t);
        } else if (progress <= 2) {
          const t = clamp01(progress - 1);
          tx = 0;
          sc = lerp(1.0, 1.48, t);
          ty = lerp(0, 4, t);
        } else if (progress <= 3) {
          const t = clamp01(progress - 2);
          tx = lerp(0, 22, t);
          sc = lerp(1.48, 1.05, t);
          ty = lerp(4, 0, t);
        } else if (progress <= 4) {
          const t = clamp01(progress - 3);
          tx = lerp(22, 0, t);
          sc = lerp(1.05, 0.72, t);
          ty = lerp(0, -14, t);
          op = floats.length < 4 ? 1 : lerp(1, 0.16, t);
        } else if (progress <= 5) {
          const t = clamp01(progress - 4);
          tx = lerp(0, 20, t);
          sc = lerp(0.72, 0.96, t);
          ty = lerp(-14, 2, t);
          op = floats.length < 4 ? 1 : lerp(0.16, 0.85, t);
        } else {
          const t = clamp01(progress - 5);
          tx = lerp(20, 24, t);
          sc = lerp(0.96, 1.0, t);
        }
      } else {
        const rowSlot = allForRow.indexOf(el);
        const ox = Number(el.dataset.ox);
        const oy = Number(el.dataset.oy);
        const ow = Number(el.dataset.ow);
        const oh = Number(el.dataset.oh);
        if (progress <= 1) {
          const t = clamp01(progress);
          tx = lerp((45 - (ox + ow / 2)) * 2.2, 0, t);
          ty = lerp((45 - (oy + oh / 2)) * 2.2, 0, t);
          sc = lerp(0.35, 1.0, t);
          op = lerp(0.15, 1, t);
        } else if (progress <= 2) {
          const t = clamp01(progress - 1);
          tx = lerp(0, ox < 50 ? -24 : 24, t);
          sc = lerp(1, 0.85, t);
          op = lerp(1, 0.2, t);
        } else if (progress <= 3) {
          const t = clamp01(progress - 2);
          tx = lerp(ox < 50 ? -24 : 24, 18, t);
          sc = lerp(0.85, 0.82, t);
          op = lerp(0.2, 0.72, t);
        } else if (progress <= 4) {
          const t = clamp01(progress - 3);
          const targetCenterPct = rowSlot >= 0 ? 12.5 + rowSlot * 25 : 50;
          const dxPct = (targetCenterPct - (ox + ow / 2)) * (100 / Math.max(10, ow));
          const dyPct = (36 - (oy + oh / 2)) * (100 / Math.max(10, oh));
          tx = lerp(18, dxPct, t);
          ty = lerp(0, dyPct, t);
          sc = lerp(0.82, 0.92, t);
          op = lerp(0.72, 1, t);
        } else if (progress <= 5) {
          const t = clamp01(progress - 4);
          tx = lerp(0, 18, t);
          ty = lerp(-12, 0, t);
          sc = lerp(0.92, 0.86, t);
          op = lerp(1, 0.55, t);
        } else {
          const t = clamp01(progress - 5);
          tx = lerp(18, 22, t);
          sc = lerp(0.86, 0.96, t);
          op = lerp(0.55, 1, t);
        }
      }
      el.style.opacity = op.toFixed(3);
      el.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${sc.toFixed(3)})`;
    });
  }, [open, prefersReducedMotion, ind.accent]);

  useEffect(() => {
    if (!open) return;
    setDetailHiring('Contract');
    document.documentElement.style.setProperty('--bg-current', ind.bg);
    document.documentElement.style.setProperty('--bg-deep', ind.deep);
    document.documentElement.style.setProperty('--ind-accent', ind.accent);
    document.documentElement.style.setProperty('--beam-color', ind.accent);

    if (overlayRef.current) {
      overlayRef.current.scrollTo(0, 0);
    }
    requestAnimationFrame(updateDetailScroll);
  }, [open, safeIdx, ind, updateDetailScroll]);

  useEffect(() => {
    if (!open) return;
    const overlay = overlayRef.current;
    if (!overlay) return;
    let ticking = false;
    const onScroll = () => {
      if (prefersReducedMotion || ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        updateDetailScroll();
      });
    };
    overlay.addEventListener('scroll', onScroll, { passive: true });
    return () => overlay.removeEventListener('scroll', onScroll);
  }, [open, prefersReducedMotion, updateDetailScroll]);

  useEffect(() => {
    if (!open || prefersReducedMotion) return;
    const onMouseMove = (e) => {
      const rig = visualRigRef.current;
      if (!rig) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      rig.style.transform = `rotateY(${nx * 8}deg) rotateX(${-ny * 6}deg)`;
      rig.querySelectorAll('.sprite-layer').forEach((el) => {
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
        const img = el.querySelector('img');
        if (img) {
          img.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
        }
      });
    };

    const onMouseLeave = () => {
      const rig = visualRigRef.current;
      if (!rig) return;
      rig.style.transform = '';
      rig.querySelectorAll('.sprite-layer img').forEach((img) => {
        img.style.transform = '';
      });
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, prefersReducedMotion, onClose]);

  const handleHireTalentScroll = () => {
    const overlay = overlayRef.current;
    const track = scrollTrackRef.current;
    if (!overlay || !track) return;
    const maxScroll = Math.max(1, track.offsetHeight - overlay.clientHeight);
    overlay.scrollTo({ top: maxScroll, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <>
      <div
        className={`detail-overlay${open ? ' open' : ''}`}
        id="detailOverlay"
        ref={overlayRef}
        aria-hidden={!open}
      >
        <div className="studio-bg" aria-hidden="true">
          <div className="studio-beam"></div>
          <div className="studio-dust" id="studioDust">
            {!prefersReducedMotion &&
              DUST_MOTES.map((m) => (
                <span
                  key={m.key}
                  className="dust-mote"
                  style={{
                    width: m.width,
                    height: m.height,
                    left: m.left,
                    top: m.top,
                    '--dur': m.dur,
                    '--delay': m.delay,
                    '--dx': m.dx,
                    '--alpha': m.alpha,
                  }}
                />
              ))}
          </div>
          <div className="studio-floor"></div>
        </div>

        <div className="detail-topbar">
          <button type="button" className="pill-btn" id="detailBackBtn" onClick={onClose}>
            &larr; Back
          </button>
          <a href="mailto:hr@lumora.com" className="pill-btn">
            hr@lumora.com
          </a>
        </div>

        <div className="scroll-track" id="scrollTrack" ref={scrollTrackRef}>
          <div className="sticky-stage">
            <div className="stage-inner">
              <div className="visual-rig" id="visualRig" ref={visualRigRef} aria-hidden="true">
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
                      key={`${ind.slug}-sp-${i}`}
                      className={cls}
                      ref={(el) => {
                        spriteElsRef.current[i] = el;
                      }}
                      data-depth={sp.depth ?? (sp.main ? 10 : 24)}
                      data-main={sp.main ? '1' : '0'}
                      data-ox={sp.x}
                      data-oy={sp.y}
                      data-ow={sp.w}
                      data-oh={sp.h}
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

              <div className={`chapter-layer${activeChapter === 0 ? ' active' : ''}`} data-chapter="0">
                <div className="chapter-copy">
                  <div className="chapter-kicker" id="ch1Kicker">{`${numStr} / ${ind.name}`}</div>
                  <h1 className="serif-headline" id="ch1Title">
                    <span className="line-1 blur-word">{ind.line1}</span>
                    <span className="line-2 blur-word">{ind.line2}</span>
                  </h1>
                  <p className="chapter-desc" id="ch1Tagline">{ind.tagline}</p>
                  <button type="button" className="pill-btn primary" id="hireTalentBtn" onClick={handleHireTalentScroll}>
                    Hire talent &rarr;
                  </button>
                </div>
              </div>

              <div className={`chapter-layer${activeChapter === 1 ? ' active' : ''}`} data-chapter="1">
                <div className="chapter-copy">
                  <div className="chapter-kicker">02 / Specialized Disciplines</div>
                  <h2 className="serif-headline">
                    <span className="line-1 blur-word">Every role,</span>
                    <span className="line-2 blur-word">precision matched.</span>
                  </h2>
                  <p className="chapter-desc" id="ch2Desc">
                    {`${ind.name} teams across ${ind.roles.map((r) => r.name.toLowerCase()).join(', ')}.`}
                  </p>
                </div>
              </div>

              <div className={`chapter-layer${activeChapter === 2 ? ' active' : ''}`} data-chapter="2">
                <div className="chapter-copy">
                  <div className="chapter-kicker">03 / Standards &amp; Screening</div>
                  <h2 className="serif-headline">
                    <span className="line-1 blur-word">Built for</span>
                    <span className="line-2 blur-word" id="ch3Focus">{ind.macroWord}</span>
                  </h2>
                  <p className="chapter-desc" id="ch3Desc">{ind.macroDesc}</p>
                </div>
              </div>

              <div className={`chapter-layer${activeChapter === 3 ? ' active' : ''}`} data-chapter="3">
                <div className="chapter-copy">
                  <div className="chapter-kicker">04 / Practice Overview</div>
                  <h2 className="serif-headline">
                    <span className="line-1 blur-word" id="ch4Line1">{ind.sideLine1}</span>
                    <span className="line-2 blur-word" id="ch4Line2">{ind.sideLine2}</span>
                  </h2>
                  <p className="chapter-desc" id="ch4Desc">{ind.intro}</p>
                </div>
              </div>

              <div className={`chapter-layer${activeChapter === 4 ? ' active' : ''}`} data-chapter="4">
                <div className="layers-row-wrap">
                  <div className="chapter-kicker">05 / Core Roles</div>
                  <div className="layers-grid" id="layersGrid">
                    {ind.roles.map((r) => (
                      <div className="layer-col" key={r.name}>
                        <div className="layer-stem"></div>
                        <div className="layer-role">{r.name}</div>
                        <div className="layer-focus">{r.focus}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className={`chapter-layer${activeChapter === 5 ? ' active' : ''}`} data-chapter="5">
                <div style={{ width: '100%' }}>
                  <div className="chapter-kicker">06 / Hiring Models</div>
                  <h2 className="serif-headline" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.6rem)', margin: '12px 0 8px' }}>
                    <span className="line-1 blur-word">Flexible engagement,</span>
                    <span className="line-2 blur-word">tailored to demand.</span>
                  </h2>
                  <div className="hiring-grid" id="hiringGrid">
                    {HIRING_MODELS.map((m, i) => (
                      <button
                        key={m.name}
                        type="button"
                        className={`hiring-card${detailHiring === m.name ? ' selected' : ''}`}
                        data-model={m.name}
                        data-beam={m.beam || ind.accent}
                        onClick={() => {
                          setDetailHiring(m.name);
                          document.documentElement.style.setProperty('--beam-color', m.beam || ind.accent);
                        }}
                      >
                        <div className="hiring-card-kicker">{`0${i + 1} / Engagement`}</div>
                        <div className="hiring-card-title">{m.name}</div>
                        <div className="hiring-card-desc">{m.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className={`chapter-layer${activeChapter === 6 ? ' active' : ''}`} data-chapter="6">
                <div className="finale-wrap">
                  <div className="chapter-kicker">07 / Four-Stage Process</div>
                  <h2 className="serif-headline" style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.3rem)', margin: '12px 0 6px' }}>
                    <span className="line-1 blur-word">Start your</span>
                    <span className="line-2 blur-word">placement.</span>
                  </h2>
                  <ol className="steps-list">
                    <li className="step-item"><span className="step-num">01</span><div className="step-title">Requirement</div></li>
                    <li className="step-item"><span className="step-num">02</span><div className="step-title">Consultation</div></li>
                    <li className="step-item"><span className="step-num">03</span><div className="step-title">Sourcing &amp; placement</div></li>
                    <li className="step-item"><span className="step-num">04</span><div className="step-title">Follow-up</div></li>
                  </ol>
                  <div className="finale-actions">
                    <a href={finaleHref} className="pill-btn primary" id="finaleEnquiryBtn">
                      Enquire &middot; hr@lumora.com
                    </a>
                    <button
                      type="button"
                      className="pill-btn"
                      id="nextIndustryBtn"
                      onClick={() => onOpenIndustry((safeIdx + 1) % INDUSTRIES.length)}
                    >
                      {`Next: ${nextInd.name} \u2192`}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="hc-extended" id="industryExtended" aria-label="Industry Workforce Solutions">
          {extData && (
            <div className="hc-wrap" id="industryExtendedBody">
              <div className="hc-intro-banner framed">
                <i className="corner tl"></i><i className="corner tr"></i><i className="corner bl"></i><i className="corner br"></i>
                <div className="hc-kicker">{`01 / ${ind.name} Workforce Solutions`}</div>
                <h2 className="hc-intro-title" dangerouslySetInnerHTML={{ __html: extData.introTitle }} />
                <p className="hc-lead">{extData.introLead}</p>
              </div>

              <div className="hc-band">
                <div className="eyebrow-row"><span>02 / Domain Depth</span><hr className="rule in" /><span>{ind.name}</span></div>
                <div className="hc-grid-2">
                  <div className="hc-card framed">
                    <i className="corner tl"></i><i className="corner tr"></i><i className="corner bl"></i><i className="corner br"></i>
                    <h3>Industry Insight &amp; Expertise</h3>
                    <p dangerouslySetInnerHTML={{ __html: extData.insightDesc }} />
                  </div>
                  <div className="hc-card framed">
                    <i className="corner tl"></i><i className="corner tr"></i><i className="corner bl"></i><i className="corner br"></i>
                    <h4>{extData.settingsTitle}</h4>
                    <ul className="hc-bullets">
                      {extData.settings.map((s, idx) => (
                        <li key={idx} dangerouslySetInnerHTML={{ __html: s }} />
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <figure className="hc-media-break">
                <div className="hc-media-frame">
                  <img src={ind.image} alt={`${ind.name} workforce environment`} />
                </div>
                <figcaption className="hc-media-caption">
                  <span><strong dangerouslySetInnerHTML={{ __html: extData.media1Title }} /> &mdash; <span dangerouslySetInnerHTML={{ __html: extData.media1Sub }} /></span>
                  <span dangerouslySetInnerHTML={{ __html: extData.media1Meta }} />
                </figcaption>
              </figure>

              <div className="hc-band">
                <div className="eyebrow-row"><span>03 / Talent Pool</span><hr className="rule in" /><span>1M+ Credentialed Network</span></div>
                <div className="section-head">
                  <h2 className="section-title">{`Specialized ${ind.name} Network`}</h2>
                  <p className="section-sub">{extData.talentSub}</p>
                </div>
                <div className="hc-grid-4">
                  {extData.talentCards.map((c, idx) => (
                    <article className="hc-card framed" key={idx}>
                      <i className="corner tl"></i><i className="corner tr"></i><i className="corner bl"></i><i className="corner br"></i>
                      <h4 dangerouslySetInnerHTML={{ __html: c.title }} />
                      <p dangerouslySetInnerHTML={{ __html: c.desc }} />
                    </article>
                  ))}
                </div>
              </div>

              <div className="hc-band">
                <div className="eyebrow-row"><span>04 / Flexible Staffing</span><hr className="rule in" /><span>Workforce Agility</span></div>
                <div className="hc-grid-3">
                  <div className="hc-card framed">
                    <i className="corner tl"></i><i className="corner tr"></i><i className="corner bl"></i><i className="corner br"></i>
                    <h3>Scale With Demand</h3>
                    <p dangerouslySetInnerHTML={{ __html: extData.flexScaleDesc }} />
                  </div>
                  <div className="hc-card framed">
                    <i className="corner tl"></i><i className="corner tr"></i><i className="corner bl"></i><i className="corner br"></i>
                    <h3>Contract &amp; Project Coverage</h3>
                    <p dangerouslySetInnerHTML={{ __html: extData.flexContractDesc }} />
                  </div>
                  <div className="hc-card framed">
                    <i className="corner tl"></i><i className="corner tr"></i><i className="corner bl"></i><i className="corner br"></i>
                    <h3>Contract-to-Direct &amp; Direct</h3>
                    <p dangerouslySetInnerHTML={{ __html: extData.flexDirectDesc }} />
                  </div>
                </div>
              </div>

              <figure className="hc-media-break">
                <div className="hc-media-frame">
                  <div className="hc-consultation-stage">
                    <img src={sp1} alt={`${ind.name} specialist detail`} />
                    <img src={sp2} alt={`${ind.name} operational focus`} />
                  </div>
                </div>
                <figcaption className="hc-media-caption">
                  <span><strong dangerouslySetInnerHTML={{ __html: extData.media2Title }} /> &mdash; <span dangerouslySetInnerHTML={{ __html: extData.media2Sub }} /></span>
                  <span dangerouslySetInnerHTML={{ __html: extData.media2Meta }} />
                </figcaption>
              </figure>

              <div className="hc-band">
                <div className="eyebrow-row"><span>05 / Quality &amp; Alignment</span><hr className="rule in" /><span>Compliance &amp; Strategy</span></div>
                <div className="hc-grid-2">
                  <div className="hc-card framed">
                    <i className="corner tl"></i><i className="corner tr"></i><i className="corner bl"></i><i className="corner br"></i>
                    <h3>Screening &amp; Credentialing</h3>
                    <p>{extData.screenDesc}</p>
                    <ul className="hc-bullets">
                      {extData.screenBullets.map((b, idx) => (
                        <li key={idx} dangerouslySetInnerHTML={{ __html: b }} />
                      ))}
                    </ul>
                  </div>
                  <div className="hc-card framed">
                    <i className="corner tl"></i><i className="corner tr"></i><i className="corner bl"></i><i className="corner br"></i>
                    <h3>Tailored Recruitment</h3>
                    <p dangerouslySetInnerHTML={{ __html: extData.tailorDesc }} />
                    <ul className="hc-bullets">
                      {extData.tailorBullets.map((b, idx) => (
                        <li key={idx} dangerouslySetInnerHTML={{ __html: b }} />
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <figure className="hc-media-break">
                <div className="hc-media-frame">
                  <div className="hc-consultation-stage">
                    <img src={sp1} alt={`${ind.name} workflow`} />
                    <img src={sp0} alt={`${ind.name} core practice`} />
                    <img src={sp3} alt={`${ind.name} precision tools`} />
                  </div>
                </div>
                <figcaption className="hc-media-caption">
                  <span><strong dangerouslySetInnerHTML={{ __html: extData.media3Title }} /> &mdash; <span dangerouslySetInnerHTML={{ __html: extData.media3Sub }} /></span>
                  <span dangerouslySetInnerHTML={{ __html: extData.media3Meta }} />
                </figcaption>
              </figure>

              <div className="hc-band" style={{ marginBottom: 0 }}>
                <div className="eyebrow-row"><span>06 / Speed &amp; Retention</span><hr className="rule in" /><span>End-to-End Delivery</span></div>
                <div className="hc-grid-2">
                  <div className="hc-card framed">
                    <i className="corner tl"></i><i className="corner tr"></i><i className="corner bl"></i><i className="corner br"></i>
                    <h3>Rapid Placements</h3>
                    <p>{extData.rapidDesc}</p>
                  </div>
                  <div className="hc-card framed">
                    <i className="corner tl"></i><i className="corner tr"></i><i className="corner bl"></i><i className="corner br"></i>
                    <h3>Post-Placement Support</h3>
                    <p>{extData.postDesc}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="hc-footer" aria-label="Industry page footer">
            <div className="hc-footer-inner">
              <div className="footer-directory" style={{ borderTop: 'none', paddingLeft: 0, paddingRight: 0, background: 'transparent' }}>
                <div className="footer-dir-col">
                  <h4>Services</h4>
                  <ul className="footer-dir-list">
                    <li><button type="button" onClick={() => onNavigate('services')}>Contract Staffing</button></li>
                    <li><button type="button" onClick={() => onNavigate('services')}>Contract-to-Direct</button></li>
                    <li><button type="button" onClick={() => onNavigate('services')}>Direct Placement</button></li>
                    <li><button type="button" onClick={() => onNavigate('services')}>Employer Advantages</button></li>
                    <li><button type="button" onClick={() => onNavigate('services')}>Job Seeker Guidance</button></li>
                  </ul>
                </div>
                <div className="footer-dir-col">
                  <h4>Industries</h4>
                  <ul className="footer-dir-list">
                    {INDUSTRIES.map((item, idx) => (
                      <li key={item.slug}>
                        <button type="button" onClick={() => onOpenIndustry(idx)}>{item.name}</button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="footer-dir-col">
                  <h4>Office Addresses</h4>
                  <ul className="footer-dir-list">
                    <li>Hazlet, New Jersey (HQ)</li>
                    <li>New York, New York</li>
                    <li>Virginia Beach, Virginia</li>
                    <li>Lewes, Delaware</li>
                  </ul>
                </div>
                <div className="footer-dir-col">
                  <h4>Contact Details</h4>
                  <ul className="footer-dir-list">
                    <li><a href="mailto:hr@lumora.com">hr@lumora.com</a></li>
                    <li><a href="tel:+13322557171">(332) 255-7171</a></li>
                    <li><button type="button" onClick={() => onNavigate('clients')}>Client Portfolio</button></li>
                    <li>&copy; Lumora Staffing &amp; Recruitment 2026</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div
        className="chapter-hud"
        id="chapterHud"
        aria-hidden={!open}
        style={{ opacity: hudVisible ? '1' : '0' }}
      >
        <span className="hud-chapter" id="hudChapterName">{CHAPTER_NAMES[activeChapter]}</span>
        <div className="hud-bar"><div className="hud-fill" id="hudFill" style={{ width: `${scrollPct}%` }}></div></div>
        <span className="hud-pct" id="hudPct">{`${scrollPct}%`}</span>
      </div>
    </>
  );
}
