import React, { useEffect, useRef, useState } from 'react';

export function Footer({ onNavigate, onOpenIndustry, prefersReducedMotion }) {
  const canvasRef = useRef(null);
  const wordmarkRef = useRef(null);
  const spotRef = useRef(null);
  const textRef = useRef(null);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const fc = canvasRef.current;
    if (!fc) return;
    const fg = fc.getContext('2d');
    let rafId = 0;
    let ft = 0;

    function drawDrive(t) {
      const w = (fc.width = fc.clientWidth || 1200);
      const h = (fc.height = fc.clientHeight || 800);
      fg.clearRect(0, 0, w, h);

      const hy = h * 0.54;
      const cx = w * 0.5;
      const sunR = Math.min(w, h) * 0.22;
      const sunGrad = fg.createRadialGradient(cx, hy - sunR * 0.2, 0, cx, hy - sunR * 0.2, sunR * 1.8);
      sunGrad.addColorStop(0, 'rgba(255, 195, 130, 0.36)');
      sunGrad.addColorStop(0.35, 'rgba(255, 77, 0, 0.16)');
      sunGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      fg.fillStyle = sunGrad;
      fg.fillRect(0, 0, w, h);

      fg.beginPath();
      fg.arc(cx, hy - sunR * 0.15, sunR * 0.55, Math.PI, 0);
      fg.fillStyle = 'rgba(244, 239, 230, 0.18)';
      fg.fill();

      fg.strokeStyle = 'rgba(244, 239, 230, 0.18)';
      fg.lineWidth = 1;
      for (let i = -14; i <= 14; i++) {
        fg.beginPath();
        fg.moveTo(cx + i * 18, hy);
        fg.lineTo(cx + i * 190, h);
        fg.stroke();
      }
      const scrollOff = prefersReducedMotion ? 0 : (t * 0.22) % 1;
      for (let r = 0; r < 14; r++) {
        const p = Math.pow((r + scrollOff) / 14, 2.1);
        const y = hy + p * (h - hy);
        fg.beginPath();
        fg.moveTo(0, y);
        fg.lineTo(w, y);
        fg.stroke();
      }
      fg.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      fg.lineWidth = 3;
      for (let r = 0; r < 10; r++) {
        const p0 = Math.pow((r + scrollOff) / 10, 2.1);
        const p1 = Math.pow((r + 0.45 + scrollOff) / 10, 2.1);
        if (p1 > 1) continue;
        fg.beginPath();
        fg.moveTo(cx, hy + p0 * (h - hy));
        fg.lineTo(cx, hy + p1 * (h - hy));
        fg.stroke();
      }
    }

    function tickFooter() {
      ft += 0.016;
      drawDrive(ft);
      if (!prefersReducedMotion) rafId = requestAnimationFrame(tickFooter);
    }
    tickFooter();
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subj = encodeURIComponent('Lumora Staffing Enquiry');
    const body = encodeURIComponent(`Hello Lumora Team,\n\nContact email: ${email}\n\nWe would like to discuss staffing support.\n`);
    window.location.href = `mailto:hr@lumora.com?subject=${subj}&body=${body}`;
  };

  const handleWordmarkMove = (e) => {
    if (prefersReducedMotion) return;
    const wm = wordmarkRef.current;
    const spot = spotRef.current;
    const txt = textRef.current;
    if (!wm || !spot || !txt) return;
    const r = wm.getBoundingClientRect();
    const cx = (((e.clientX - r.left) / r.width) * 100).toFixed(1);
    const cy = (((e.clientY - r.top) / r.height) * 100).toFixed(1);
    spot.setAttribute('cx', `${cx}%`);
    spot.setAttribute('cy', `${cy}%`);
    txt.setAttribute('fill', 'url(#lumoraFooterSpot)');
  };

  const handleWordmarkLeave = () => {
    if (textRef.current) textRef.current.removeAttribute('fill');
  };

  return (
    <footer>
      <div className="footer-drive-bg" aria-hidden="true">
        <canvas className="footer-drive-canvas" id="footerDriveCanvas" ref={canvasRef} />
      </div>

      <div className="fcard-wrap">
        <div className="fcard framed">
          <div>
            <p className="tag">Staffing &amp; Recruitment — Hazlet, NJ</p>
            <h3>Ready to hire?</h3>
            <p className="sub">Share your role requirements and timeline, or reach our recruitment desk directly at hr@lumora.com.</p>
          </div>
          <div>
            <form className="fcard-form" id="footerForm" onSubmit={handleSubmit} noValidate>
              <input
                type="email"
                id="footerEmail"
                placeholder="you@company.com"
                aria-label="Your work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary">Send Enquiry &rarr;</button>
            </form>
            <p className="fine">(332) 255-7171 &middot; Hazlet, NJ &middot; New York &middot; Virginia Beach &middot; Lewes, DE</p>
          </div>
        </div>
      </div>

      <div className="footer-directory-band">
        <div className="footer-directory" aria-label="Footer directory">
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
              <li><button type="button" onClick={() => onOpenIndustry(0)}>Healthcare</button></li>
              <li><button type="button" onClick={() => onOpenIndustry(1)}>Information Technology</button></li>
              <li><button type="button" onClick={() => onOpenIndustry(2)}>Pharmaceutical &amp; Scientific</button></li>
              <li><button type="button" onClick={() => onOpenIndustry(3)}>Engineering</button></li>
              <li><button type="button" onClick={() => onOpenIndustry(4)}>Finance</button></li>
              <li><button type="button" onClick={() => onOpenIndustry(5)}>Executive Staffing</button></li>
              <li><button type="button" onClick={() => onOpenIndustry(6)}>Aerospace</button></li>
              <li><button type="button" onClick={() => onOpenIndustry(7)}>Manufacturing</button></li>
              <li><button type="button" onClick={() => onOpenIndustry(8)}>Federal &amp; State</button></li>
            </ul>
          </div>
          <div className="footer-dir-col">
            <h4>Office Addresses</h4>
            <ul className="footer-dir-list footer-office-list">
              <li className="footer-office-item">
                <strong>Headquarters</strong>
                <span>3400 State Route 35, Suite 9B, Hazlet, New Jersey 07730, USA</span>
              </li>
              <li className="footer-office-item">
                <strong>New York</strong>
                <span>211 East 43rd Street, FL 7-100, New York, NY 10017, USA</span>
              </li>
              <li className="footer-office-item">
                <strong>Virginia</strong>
                <span>4445 Corporation Ln, Ste 264, Virginia Beach, VA 23462-3262, USA</span>
              </li>
              <li className="footer-office-item">
                <strong>Delaware</strong>
                <span>16192 Coastal Hwy, Lewes, Delaware 19958, USA</span>
              </li>
              <li className="footer-office-item">
                <strong>India</strong>
                <span>1-8-382/LG/C, Queen&rsquo;s Plaza, beside Rasoolpura Metro Station, Begumpet, Hyderabad, Telangana 500003, India</span>
              </li>
            </ul>
          </div>
          <div className="footer-dir-col">
            <h4>Contact Details</h4>
            <ul className="footer-dir-list">
              <li><a href="mailto:hr@lumora.com">hr@lumora.com</a></li>
              <li><a href="tel:+13322557171">(332) 255-7171</a></li>
              <li><button type="button" onClick={() => onNavigate('clients')}>Client Portfolio</button></li>
              <li>Mon–Fri · Recruitment Desk</li>
            </ul>
          </div>
        </div>
      </div>

      <div
        className="footer-wordmark"
        id="footerWordmark"
        ref={wordmarkRef}
        onPointerMove={handleWordmarkMove}
        onPointerLeave={handleWordmarkLeave}
      >
        <svg viewBox="0 0 1440 145" xmlns="http://www.w3.org/2000/svg" aria-label="LUMORA.26">
          <defs>
            <radialGradient id="lumoraFooterSpot" ref={spotRef} cx="50%" cy="50%" r="38%">
              <stop offset="0%" stopColor="#ff8a3d" />
              <stop offset="48%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#e6e6e6" stopOpacity="0.82" />
            </radialGradient>
          </defs>
          <text
            ref={textRef}
            x="0"
            y="132"
            textLength="1440"
            lengthAdjust="spacingAndGlyphs"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontWeight="700"
            fontSize="184"
            letterSpacing="-6"
          >
            LUMORA.26
          </text>
        </svg>
      </div>

      <div className="footer-bottom">
        <div className="footer-links">
          <button type="button" onClick={() => onNavigate('home')}>Home</button>
          <button type="button" onClick={() => onNavigate('industries')}>Industries</button>
          <button type="button" onClick={() => onNavigate('services')}>Services</button>
          <button type="button" onClick={() => onNavigate('clients')}>Clients</button>
          <button type="button" onClick={() => onNavigate('careers')}>Careers</button>
          <a href="mailto:hr@lumora.com">hr@lumora.com</a>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ color: 'var(--bg-accent)' }}>
            Back to top &uarr;
          </button>
        </div>
        <div>&copy; Lumora Staffing &amp; Recruitment 2026</div>
      </div>
    </footer>
  );
}
