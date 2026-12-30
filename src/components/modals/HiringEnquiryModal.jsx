import React, { useEffect, useRef, useState } from 'react';

export function HiringEnquiryModal({ open, onClose, onToast }) {
  const nameRef = useRef(null);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [industry, setIndustry] = useState('');
  const [type, setType] = useState('');
  const [count, setCount] = useState('1');
  const [details, setDetails] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState({ show: false, ok: false, msg: '' });

  useEffect(() => {
    if (open) {
      const id = setTimeout(() => nameRef.current?.focus(), 60);
      return () => clearTimeout(id);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const setFeedback = (ok, msg) => {
    setStatus({ show: true, ok, msg });
    if (onToast) onToast(msg, ok ? 'ok' : 'err');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const n = name.trim();
    const c = company.trim();
    const em = email.trim();
    const ph = phone.trim();
    const dt = details.trim();
    if (!n || !c || !em || !ph || !industry || !type || !count || !dt) {
      setFeedback(false, 'Please complete all required fields.');
      return;
    }
    if (!consent) {
      setFeedback(false, 'Please agree to the Privacy Notice before submitting.');
      return;
    }
    setFeedback(
      true,
      `Thank you, ${n}. Your ${type} hiring enquiry for ${count} ${industry} role(s) at ${c} has been recorded for our recruitment desk (hr@lumora.com).`
    );
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setIndustry('');
    setType('');
    setCount('1');
    setDetails('');
    setConsent(false);
  };

  return (
    <div
      className={`careers-modal-backdrop${open ? ' open' : ''}`}
      id="hiringEnquiryModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="heModalHeading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="careers-modal-shell">
        <div className="careers-modal-top">
          <div>
            <div className="eyebrow-row" style={{ marginBottom: '8px' }}>
              <span>Hiring Enquiry</span><hr className="rule in" /><span>Employers</span>
            </div>
            <h2 className="section-title" id="heModalHeading" style={{ color: '#ffffff' }}>
              Tell us what you are hiring for
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <p className="section-sub" style={{ color: 'rgba(244,239,230,0.72)', fontSize: '0.86rem', maxWidth: '34ch' }}>
              Share your role details and preferred hiring model so our team can follow up with a clear plan.
            </p>
            <button
              type="button"
              className="careers-modal-close"
              id="heModalCloseBtn"
              aria-label="Close hiring enquiry form"
              onClick={onClose}
            >
              Close &times;
            </button>
          </div>
        </div>
        <form
          className="lumora-form-card framed"
          id="hiringEnquiryForm"
          style={{ marginTop: 0, background: 'linear-gradient(160deg, rgba(16, 28, 44, 0.94), rgba(10, 17, 28, 0.98))' }}
          onSubmit={handleSubmit}
          noValidate
        >
          <i className="corner tl"></i><i className="corner tr"></i><i className="corner bl"></i><i className="corner br"></i>
          <div className="lumora-form-grid">
            <div className="lumora-field">
              <label className="lumora-label" htmlFor="heName">Full name <span className="req">*</span></label>
              <input ref={nameRef} className="lumora-input" id="heName" type="text" placeholder="Alex Rivera" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="lumora-field">
              <label className="lumora-label" htmlFor="heCompany">Company <span className="req">*</span></label>
              <input className="lumora-input" id="heCompany" type="text" placeholder="Your organization" value={company} onChange={(e) => setCompany(e.target.value)} required />
            </div>
            <div className="lumora-field">
              <label className="lumora-label" htmlFor="heEmail">Work email <span className="req">*</span></label>
              <input className="lumora-input" id="heEmail" type="email" placeholder="name@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="lumora-field">
              <label className="lumora-label" htmlFor="hePhone">Phone number <span className="req">*</span></label>
              <input className="lumora-input" id="hePhone" type="tel" placeholder="(555) 123-4567" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            </div>
            <div className="lumora-field">
              <label className="lumora-label" htmlFor="heIndustry">Industry <span className="req">*</span></label>
              <select className="lumora-select" id="heIndustry" value={industry} onChange={(e) => setIndustry(e.target.value)} required>
                <option value="">Select an industry</option>
                <option>Healthcare</option>
                <option>Information Technology</option>
                <option>Pharmaceutical &amp; Scientific</option>
                <option>Engineering</option>
                <option>Finance</option>
                <option>Executive Staffing</option>
                <option>Aerospace</option>
                <option>Manufacturing</option>
                <option>Federal &amp; State</option>
              </select>
            </div>
            <div className="lumora-field">
              <label className="lumora-label" htmlFor="heType">Hiring type <span className="req">*</span></label>
              <select className="lumora-select" id="heType" value={type} onChange={(e) => setType(e.target.value)} required>
                <option value="">Select hiring model</option>
                <option>Contract</option>
                <option>Contract-to-Direct</option>
                <option>Direct</option>
              </select>
            </div>
            <div className="lumora-field">
              <label className="lumora-label" htmlFor="heCount">Number of roles <span className="req">*</span></label>
              <input className="lumora-input" id="heCount" type="number" min="1" value={count} onChange={(e) => setCount(e.target.value)} required />
            </div>
            <div className="lumora-field full">
              <label className="lumora-label" htmlFor="heDetails">Role details &amp; timeline <span className="req">*</span></label>
              <textarea
                className="lumora-textarea"
                id="heDetails"
                maxLength={1000}
                placeholder="Outline the role titles, key skills, location, and target start date..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                required
              />
              <div className="lumora-counter" id="heDetailsCount">{`${details.length} / 1000`}</div>
            </div>
            <div className="lumora-field full">
              <label className="lumora-consent">
                <input type="checkbox" id="heConsent" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
                <span>
                  I agree to the <a href="#contact" className="notice-link">Privacy Notice</a> and consent to Lumora using these details to respond to my hiring enquiry.{' '}
                  <span style={{ color: 'var(--bg-accent)' }}>*</span>
                </span>
              </label>
            </div>
            <div className="lumora-field full">
              <div><button type="submit" className="btn-primary">Submit requirement</button></div>
            </div>
          </div>
          <div className={`lumora-form-status${status.show ? ` show ${status.ok ? 'ok' : 'err'}` : ''}`} id="heStatus" role="status">
            {status.msg}
          </div>
        </form>
      </div>
    </div>
  );
}
