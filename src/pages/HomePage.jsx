import React, { useState } from 'react';
import { INDUSTRIES } from '../data/industries';

function CheckItem({ children }) {
  return (
    <li className="drawn">
      <svg className="check-svg" viewBox="0 0 24 24" aria-hidden="true">
        <circle className="check-circle" cx="12" cy="12" r="9" />
        <path className="check-path" d="M8 12.5l2.8 2.8L16.5 9" />
      </svg>
      <span>{children}</span>
    </li>
  );
}

const TESTIMONIALS = [
  {
    num: '01 / IT SECTOR',
    initials: 'VT',
    role: 'IT Staffing Partner',
    name: 'Viveklove Tina',
    quote: '“Lumora has been my go-to partner for staffing solutions in the IT sector. Their professional and knowledgeable team understands my needs and consistently delivers top-tier candidates, making my job easier and my team more productive.”',
  },
  {
    num: '02 / CRITICAL IT',
    initials: 'WC',
    role: 'Technology Leadership',
    name: 'Warren Collins',
    quote: '“Our experience with Lumora has been top-notch. Their professional staffing solutions helped us find the perfect candidate for a critical IT role. The team’s dedication to understanding our needs and delivering quality talent is commendable.”',
  },
  {
    num: '03 / PARTNERSHIP',
    initials: 'AA',
    role: 'Enterprise Partner',
    name: 'Adeel Abbas',
    quote: '“Working with Lumora feels like working with a partner, not just a service provider. Their personalized approach and commitment to delivering the best solutions have made them an integral part of our success.”',
  },
  {
    num: '04 / HEALTHCARE',
    initials: 'PB',
    role: 'Healthcare Operations',
    name: 'Pam Butler',
    quote: '“Our company’s partnership with Lumora has been a defining factor in our success. Their focus on quality and professionalism is evident in their healthcare staffing solutions. The NJ address at 3400 State Route 35, Hazlet, symbolizes their commitment to local excellence.”',
  },
  {
    num: '05 / EMERGENCY PHYSICIAN',
    initials: 'AL',
    role: 'Medical Facility Director',
    name: 'Ashik Ladka',
    quote: '“Lumora’s expertise in emergency physician staffing has been a lifesaver for our medical facility. Their quick response and dedication ensure our patients receive the top care they deserve.”',
  },
];

export function HomePage({ active, onNavigate, onOpenIndustry, onOpenHiringEnquiry }) {
  const [audienceTab, setAudienceTab] = useState('employers');

  return (
    <div className={`page-view${active ? ' active' : ''}`} id="view-home">
      <div className="surface-wrap">
        <section className="container home-hero" aria-label="Lumora Staffing">
          <div className="eyebrow-row">
            <span>Lumora — Staffing &amp; Recruitment</span>
            <hr className="rule in" />
            <span>Hazlet, NJ</span>
          </div>
          <div className="home-hero-grid">
            <div>
              <h1 className="home-h1">Talent placed with <em>precision.</em></h1>
            </div>
            <div>
              <p className="home-lead">
                Lumora connects employers with credentialed professionals across nine specialized industries—supporting contract, contract-to-direct, and direct hiring with structured screening and post-placement follow-up.
              </p>
              <div className="home-cta-row">
                <button
                  type="button"
                  className="btn-primary"
                  id="homeExploreBtn"
                  onClick={() => onNavigate('industries')}
                >
                  Explore 9 Industries &rarr;
                </button>
                <a href="mailto:hr@lumora.com" className="btn-ghost">hr@lumora.com</a>
              </div>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-card framed">
              <div className="stat-val">1M+</div>
              <div className="stat-label">Credentialed candidate network</div>
            </div>
            <div className="stat-card framed">
              <div className="stat-val">09</div>
              <div className="stat-label">Specialized industry practices</div>
            </div>
            <div className="stat-card framed">
              <div className="stat-val">04</div>
              <div className="stat-label">Stage recruitment process</div>
            </div>
          </div>

          <div className="studio-pillars-grid" aria-label="Core staffing pillars">
            <a
              href="#hiring-enquiry"
              className="studio-pillar-card framed"
              onClick={(e) => {
                e.preventDefault();
                onOpenHiringEnquiry();
              }}
            >
              <div className="studio-pillar-media">
                <img src="assets/hire-talent.jpg" alt="Hire Talent" />
                <div className="studio-pillar-scrim" aria-hidden="true"></div>
              </div>
              <div className="studio-pillar-body">
                <div>
                  <h3>Hire Talent</h3>
                  <p>Submit hiring requirements across 9 specialized industries.</p>
                </div>
                <span className="pillar-pill-cta">Enquire &rarr;</span>
              </div>
            </a>
            <a
              href="#careers"
              className="studio-pillar-card framed"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('careers');
              }}
            >
              <div className="studio-pillar-media">
                <img src="assets/find-jobs.jpg" alt="Find Jobs" />
                <div className="studio-pillar-scrim" aria-hidden="true"></div>
              </div>
              <div className="studio-pillar-body">
                <div>
                  <h3>Find Jobs</h3>
                  <p>Apply with your resume for active clinical and technical roles.</p>
                </div>
                <span className="pillar-pill-cta">Apply &rarr;</span>
              </div>
            </a>
            <a href="#services" className="studio-pillar-card framed">
              <div className="studio-pillar-media">
                <img src="assets/how-it-works.jpg" alt="How It Works" />
                <div className="studio-pillar-scrim" aria-hidden="true"></div>
              </div>
              <div className="studio-pillar-body">
                <div>
                  <h3>How It Works</h3>
                  <p>Our four-stage recruitment process from intake to follow-up.</p>
                </div>
                <span className="pillar-pill-cta">Explore &rarr;</span>
              </div>
            </a>
            <a
              href="#clients"
              className="studio-pillar-card framed"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('clients');
              }}
            >
              <div className="studio-pillar-media">
                <img src="assets/our-clients.jpg" alt="Our Clients" />
                <div className="studio-pillar-scrim" aria-hidden="true"></div>
              </div>
              <div className="studio-pillar-body">
                <div>
                  <h3>Our Clients</h3>
                  <p>Long-term partnerships with healthcare and enterprise leaders.</p>
                </div>
                <span className="pillar-pill-cta">Partners &rarr;</span>
              </div>
            </a>
          </div>
        </section>

        <section className="container" id="services" style={{ paddingTop: 0 }} aria-label="Recruitment services">
          <div className="eyebrow-row"><span>Engagement Models</span><hr className="rule in" /><span>Services</span></div>
          <div className="section-head">
            <h2 className="section-title">Built for how teams hire</h2>
            <p className="section-sub">Choose contract agility, contract-to-direct evaluation, or direct permanent placement.</p>
          </div>
          <div className="services-grid home-models-grid">
            <article className="service-card framed home-model-card" style={{ '--model-accent': '#2dd4bf' }}>
              <div className="home-model-head">
                <div className="service-num">01 / CONTRACT</div>
                <span className="home-model-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><polyline points="12 7 12 12 15 14" /></svg>
                </span>
              </div>
              <h3>Contract Staffing</h3>
              <p>Rapid coverage for census spikes, project milestones, and defined timelines with pre-vetted specialists.</p>
              <button type="button" className="home-model-link" onClick={() => onNavigate('services')}>
                Learn more &rarr;
              </button>
            </article>
            <article className="service-card framed home-model-card" style={{ '--model-accent': '#ff4d00' }}>
              <div className="home-model-head">
                <div className="service-num">02 / EVALUATION</div>
                <span className="home-model-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 0 1 4-4h14" /><polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 0 1-4 4H3" /></svg>
                </span>
              </div>
              <h3>Contract-to-Direct</h3>
              <p>Validate real-world technical delivery and team fit before converting professionals to permanent payroll.</p>
              <button type="button" className="home-model-link" onClick={() => onNavigate('services')}>
                Learn more &rarr;
              </button>
            </article>
            <article className="service-card framed home-model-card" style={{ '--model-accent': '#3b82f6' }}>
              <div className="home-model-head">
                <div className="service-num">03 / PERMANENT</div>
                <span className="home-model-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></svg>
                </span>
              </div>
              <h3>Direct Placement</h3>
              <p>Targeted searches for long-horizon roles, institutional continuity, and senior leadership mandates.</p>
              <button type="button" className="home-model-link" onClick={() => onNavigate('services')}>
                Learn more &rarr;
              </button>
            </article>
          </div>

          <div className="audience-header">
            <h2 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.7rem)' }}>What Lumora Offers</h2>
            <div className="segmented" id="audienceToggle" data-active={audienceTab} role="tablist">
              <div className="segmented-indicator" aria-hidden="true"></div>
              <button
                type="button"
                role="tab"
                aria-selected={audienceTab === 'employers'}
                className={audienceTab === 'employers' ? 'active' : ''}
                data-tab="employers"
                onClick={() => setAudienceTab('employers')}
              >
                For Employers
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={audienceTab === 'seekers'}
                className={audienceTab === 'seekers' ? 'active' : ''}
                data-tab="seekers"
                onClick={() => setAudienceTab('seekers')}
              >
                For Job Seekers
              </button>
            </div>
          </div>

          <div className={`audience-panel${audienceTab === 'employers' ? ' active' : ''}`} id="panel-employers">
            <div className="offer-card framed">
              <div className="offer-card-kicker">01 / Employers</div>
              <h3>Employer Advantages</h3>
              <ul className="check-list" data-check-group>
                <CheckItem>Hire Best Talent across specialized industries.</CheckItem>
                <CheckItem>Access to a 1+ Million Credentialed Database.</CheckItem>
                <CheckItem>Candidate Background and Reference Checks.</CheckItem>
                <CheckItem>Compliance to JCAHO and ISO Standards.</CheckItem>
                <CheckItem>Quick Turnaround and AI-Powered Job Boards.</CheckItem>
              </ul>
            </div>
            <div className="offer-card framed">
              <div className="offer-card-kicker">02 / Workflow</div>
              <h3>Four-Stage Recruitment Process</h3>
              <ul className="check-list" data-check-group>
                <CheckItem>1. Submission of employer requirements.</CheckItem>
                <CheckItem>2. Initial consultation with the recruitment team.</CheckItem>
                <CheckItem>3. Candidate sourcing, screening, selection, and placement.</CheckItem>
                <CheckItem>4. Post-placement follow-up and support.</CheckItem>
              </ul>
            </div>
          </div>

          <div className={`audience-panel${audienceTab === 'seekers' ? ' active' : ''}`} id="panel-seekers">
            <div className="offer-card framed">
              <div className="offer-card-kicker">01 / Candidates</div>
              <h3>Career &amp; Recruiter Guidance</h3>
              <ul className="check-list" data-check-group>
                <CheckItem>Assured Placements and Best Opportunities.</CheckItem>
                <CheckItem>Best Pay in the Industry.</CheckItem>
                <CheckItem>Professional recruiter assistance.</CheckItem>
                <CheckItem>Resume optimization and improvement guidance.</CheckItem>
                <CheckItem>Interview preparation and career guidance.</CheckItem>
                <CheckItem>Application status updates &amp; interview feedback communication.</CheckItem>
                <CheckItem>Training and professional development resources.</CheckItem>
              </ul>
            </div>
            <div className="offer-card framed">
              <div className="offer-card-kicker">02 / Perks</div>
              <h3>Employment Benefits</h3>
              <p style={{ margin: '0 0 12px', fontSize: '0.94rem', lineHeight: 1.6, color: 'var(--surface-muted)' }}>
                Depending on the employer and position, roles placed through Lumora may include:
              </p>
              <div className="benefit-pills">
                <span className="benefit-pill">Healthcare benefits</span>
                <span className="benefit-pill">Sign-on bonuses</span>
                <span className="benefit-pill">Completion bonuses</span>
                <span className="benefit-pill">Housing allowances</span>
                <span className="benefit-pill">Travel allowances</span>
              </div>
            </div>
          </div>
        </section>

        <section className="container" style={{ paddingTop: 0 }} aria-label="Industries We Cater">
          <div className="eyebrow-row"><span>Industries We Cater</span><hr className="rule in" /><span>Nine Practices</span></div>
          <div className="section-head">
            <h2 className="section-title">Specialized Practice Areas</h2>
            <p className="section-sub">Select any industry to explore Lumora&rsquo;s dedicated workforce solutions and credentialed roles.</p>
          </div>
          <div className="home-practices-grid">
            {INDUSTRIES.map((ind, idx) => (
              <button
                key={ind.slug}
                type="button"
                className="home-practice-tile framed"
                style={{ '--tile-accent': ind.accent, '--tile-bg': ind.bg }}
                onClick={() => onOpenIndustry(idx)}
              >
                <div className="home-practice-thumb">
                  <img src={ind.image} alt={ind.name} loading="lazy" />
                </div>
                <div className="home-practice-meta">
                  <span className="home-practice-code">{`${String(idx + 1).padStart(2, '0')} · ${ind.code}`}</span>
                  <strong className="home-practice-name">{ind.name}</strong>
                  <span className="home-practice-tag">{ind.tagline}</span>
                </div>
                <span className="home-practice-arrow" aria-hidden="true">&rarr;</span>
              </button>
            ))}
          </div>
        </section>

        <section className="container" style={{ paddingTop: 0 }} aria-label="Facts and Figures">
          <div className="eyebrow-row"><span>Facts &amp; Figures</span><hr className="rule in" /><span>Track Record</span></div>
          <div className="home-facts-strip framed">
            <div className="home-fact-item">
              <div className="stat-val">200+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="home-fact-item">
              <div className="stat-val">350+</div>
              <div className="stat-label">Current Openings</div>
            </div>
            <div className="home-fact-item">
              <div className="stat-val">600+</div>
              <div className="stat-label">Placed</div>
            </div>
            <div className="home-fact-item">
              <div className="stat-val">20+</div>
              <div className="stat-label">Years of Experience</div>
            </div>
          </div>
        </section>

        <section className="container" style={{ paddingTop: 0 }} aria-label="Testimonials">
          <div className="eyebrow-row"><span>Testimonials</span><hr className="rule in" /><span>Client Voices</span></div>
          <div className="section-head">
            <h2 className="section-title">Trusted by hiring leaders</h2>
            <p className="section-sub">Feedback from organizations partnering with Lumora across IT, healthcare, and enterprise roles.</p>
          </div>
          <div className="home-quotes-bento">
            {TESTIMONIALS.map((t) => (
              <article className="service-card framed home-quote-card" key={t.num}>
                <div className="quote-top-row">
                  <div className="service-num">{t.num}</div>
                  <span className="quote-mark" aria-hidden="true">&ldquo;</span>
                </div>
                <p className="quote-body">{t.quote}</p>
                <div className="quote-author">
                  <span className="quote-avatar" aria-hidden="true">{t.initials}</span>
                  <div>
                    <h3>{t.name}</h3>
                    <span className="quote-role">{t.role}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
