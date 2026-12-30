import React, { useMemo, useRef, useState } from 'react';
import { CAREER_JOBS, CAREER_SECTORS } from '../data/careers';

export function CareersPage({ active, onOpenApplyModal, prefersReducedMotion }) {
  const [activeSector, setActiveSector] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState(CAREER_JOBS[0].id);
  const [isSkeleton, setIsSkeleton] = useState(false);
  const [savedIds, setSavedIds] = useState({});
  const searchInputRef = useRef(null);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CAREER_JOBS.filter((job) => {
      const matchSector = activeSector === 'all' || job.sector === activeSector;
      const matchQuery =
        !q ||
        [job.title, job.sector, job.location, job.type, job.summary, ...job.qualifications]
          .join(' ')
          .toLowerCase()
          .includes(q);
      return matchSector && matchQuery;
    });
  }, [activeSector, searchQuery]);

  const effectiveSelectedJob = useMemo(() => {
    if (!filteredJobs.length) return null;
    return filteredJobs.find((j) => j.id === selectedId) || filteredJobs[0];
  }, [filteredJobs, selectedId]);

  const handleSectorChange = (sec) => {
    if (sec === activeSector) return;
    setActiveSector(sec);
    if (!prefersReducedMotion) {
      setIsSkeleton(true);
      setTimeout(() => setIsSkeleton(false), 200);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  };

  const toggleSaved = (id, e) => {
    e.stopPropagation();
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCardMove = (e) => {
    if (prefersReducedMotion) return;
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  const handleApplyClick = (job, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onOpenApplyModal(job, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <div className={`page-view${active ? ' active' : ''}`} id="view-careers">
      <section className="careers-hero-stage" aria-label="Lumora Careers Hero">
        <div className="showcase-gridlines" aria-hidden="true"></div>
        <div className="giant-bg-text" style={{ opacity: 0.45 }} aria-hidden="true">CAREERS</div>
        <div className="careers-hero-inner">
          <div>
            <div className="industry-index" style={{ color: 'var(--bg-accent)' }}>
              Lumora Careers &middot; Active Openings
            </div>
            <h1 className="home-h1 hc-shimmer-title" style={{ color: '#ffffff' }}>
              Build your <em>next chapter.</em>
            </h1>
            <p className="home-lead" style={{ marginTop: '18px', color: 'rgba(244,239,230,0.82)' }}>
              Explore active contract, contract-to-direct, and permanent opportunities across healthcare, enterprise engineering, life sciences, finance, and public sector programs.
            </p>
          </div>
          <div className="careers-hero-stats">
            <div className="careers-mini-stat hc-num-pop">
              <strong id="careersOpenCount">{CAREER_JOBS.length}</strong>
              <span>Active Roles</span>
            </div>
            <div className="careers-mini-stat hc-num-pop" style={{ animationDelay: '0.08s' }}>
              <strong>48h</strong>
              <span>Recruiter Review</span>
            </div>
            <div className="careers-mini-stat hc-num-pop" style={{ animationDelay: '0.16s' }}>
              <strong>50 States</strong>
              <span>Placement Reach</span>
            </div>
          </div>
        </div>
      </section>

      <div className="surface-wrap">
        <section className="container" aria-label="Open Positions">
          <div className="eyebrow-row">
            <span>Open Positions</span>
            <hr className="rule in" />
            <span id="careersShowingLabel" key={filteredJobs.length} className="hc-num-pop">
              {`Showing ${filteredJobs.length} of ${CAREER_JOBS.length} Roles`}
            </span>
          </div>
          <div className="careers-toolbar">
            <div className="careers-search-wrap">
              <svg className="careers-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                ref={searchInputRef}
                type="search"
                id="careersSearchInput"
                className="careers-search-input"
                placeholder="Search role, skill, or location..."
                aria-label="Search open jobs"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="button"
                className={`hc-input-clear${searchQuery ? ' visible' : ''}`}
                aria-label="Clear search"
                onClick={handleClearSearch}
              >
                &times;
              </button>
            </div>
            <div className="careers-filter-pills" id="careersFilterPills" role="tablist" aria-label="Filter jobs by practice">
              {CAREER_SECTORS.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  className={`career-filter-pill${activeSector === sec ? ' active' : ''}`}
                  data-sector={sec}
                  onClick={() => handleSectorChange(sec)}
                >
                  {sec === 'all' ? 'All Roles' : sec}
                </button>
              ))}
            </div>
          </div>

          <div className="careers-board">
            <div className="careers-list" id="careersJobList" aria-label="Job listings">
              {isSkeleton ? (
                [0, 1, 2].map((sk) => (
                  <div className="career-job-card hc-skeleton-card" key={sk} aria-hidden="true">
                    <div className="hc-skel-line w40"></div>
                    <div className="hc-skel-line w80"></div>
                    <div className="hc-skel-line w60"></div>
                  </div>
                ))
              ) : !filteredJobs.length ? (
                <div className="career-job-card">
                  <div className="career-job-title">No roles found</div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--surface-muted)' }}>
                    Adjust your search or sector filter to view active openings.
                  </p>
                </div>
              ) : (
                filteredJobs.map((job) => {
                  const isActive = effectiveSelectedJob?.id === job.id;
                  const isSaved = Boolean(savedIds[job.id]);
                  return (
                    <div
                      key={job.id}
                      className={`career-job-card hc-spotlight-card${isActive ? ' active' : ''}`}
                      data-job-id={job.id}
                      tabIndex={0}
                      role="button"
                      aria-pressed={isActive}
                      onPointerMove={handleCardMove}
                      onClick={(e) => {
                        if (e.target.closest('.career-card-apply') || e.target.closest('.hc-like-btn')) return;
                        setSelectedId(job.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(job.id);
                        }
                      }}
                    >
                      <div className="career-job-top">
                        <span className="career-job-id">{`${job.id} · ${job.sector}`}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span className="career-job-type">{job.type}</span>
                          <button
                            type="button"
                            className={`hc-like-btn${isSaved ? ' is-liked' : ''}`}
                            aria-label={isSaved ? `Remove ${job.title} from saved` : `Save ${job.title}`}
                            aria-pressed={isSaved}
                            onClick={(e) => toggleSaved(job.id, e)}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div className="career-job-title">{job.title}</div>
                      <div className="career-job-meta">
                        <span>{job.location}</span>
                        <span>{job.compensation}</span>
                      </div>
                      <div className="career-job-actions">
                        <button
                          type="button"
                          className="btn-primary career-card-apply hc-venom-btn"
                          style={{ padding: '9px 16px', fontSize: '11px' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedId(job.id);
                            handleApplyClick(job, e);
                          }}
                        >
                          <span>Apply Now</span>
                          <span className="hc-arrow" aria-hidden="true">&rarr;</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <aside className="careers-detail-card framed" id="careersJobDetail" aria-label="Selected job details">
              {!effectiveSelectedJob ? (
                <div className="career-detail-head">
                  <div className="career-detail-eyebrow">No Match</div>
                  <h3 className="career-detail-title">No matching roles</h3>
                  <p style={{ color: 'var(--surface-muted)' }}>
                    Try clearing your search or selecting a different practice filter.
                  </p>
                </div>
              ) : (
                <div key={effectiveSelectedJob.id} className="hc-detail-reveal">
                  <div className="career-detail-head">
                    <div className="career-detail-eyebrow">
                      {`${effectiveSelectedJob.id} · ${effectiveSelectedJob.sector} · ${effectiveSelectedJob.posted}`}
                    </div>
                    <h3 className="career-detail-title">{effectiveSelectedJob.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--surface-muted)' }}>
                      {effectiveSelectedJob.clientType}
                    </p>
                  </div>
                  <div className="career-detail-specs">
                    <div><strong>Location</strong><span>{effectiveSelectedJob.location}</span></div>
                    <div><strong>Employment Type</strong><span>{effectiveSelectedJob.type}</span></div>
                    <div><strong>Compensation</strong><span>{effectiveSelectedJob.compensation}</span></div>
                    <div><strong>Experience</strong><span>{effectiveSelectedJob.experience}</span></div>
                  </div>
                  <div className="career-detail-block">
                    <h4>Role Overview</h4>
                    <p>{effectiveSelectedJob.summary}</p>
                  </div>
                  <div className="career-detail-block">
                    <h4>Key Responsibilities</h4>
                    <ul className="career-detail-list">
                      {effectiveSelectedJob.responsibilities.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="career-detail-block">
                    <h4>Qualifications &amp; Requirements</h4>
                    <ul className="career-detail-list">
                      {effectiveSelectedJob.qualifications.map((q, i) => (
                        <li key={i}>{q}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="career-detail-block">
                    <h4>Benefits &amp; Perks</h4>
                    <div className="career-benefits-row">
                      {effectiveSelectedJob.benefits.map((b) => (
                        <span className="career-benefit-pill" key={b}>{b}</span>
                      ))}
                    </div>
                  </div>
                  <div className="career-detail-actions">
                    <button
                      type="button"
                      className="btn-primary hc-venom-btn"
                      id="careersDetailApplyBtn"
                      onClick={(e) => handleApplyClick(effectiveSelectedJob, e)}
                    >
                      <span>Apply for this role</span>
                      <span className="hc-arrow" aria-hidden="true">&rarr;</span>
                    </button>
                    <a
                      href={`mailto:hr@lumora.com?subject=${encodeURIComponent(
                        `Application Enquiry: ${effectiveSelectedJob.title} (${effectiveSelectedJob.id})`
                      )}`}
                      className="btn-ghost hc-learn-btn"
                    >
                      Email Recruiter
                    </a>
                  </div>
                </div>
              )}
            </aside>
          </div>
        </section>
      </div>
    </div>
  );
}
