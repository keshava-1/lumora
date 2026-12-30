import React, { useEffect, useRef, useState } from 'react';

function validateResumeFile(file) {
  if (!file) return 'Please attach a PDF or DOCX resume (max 5 MB).';
  if (!/\.(pdf|docx)$/i.test(file.name)) return 'Resume must be a PDF or DOCX file.';
  if (file.size > 5 * 1024 * 1024) return 'Resume file size must be 5 MB or less.';
  return null;
}

export function InternalApplyModal({ open, onClose, onToast }) {
  const nameRef = useRef(null);
  const fileRef = useRef(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('Recruiter');
  const [linkedin, setLinkedin] = useState('');
  const [msg, setMsg] = useState('');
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

  const setFeedback = (ok, text) => {
    setStatus({ show: true, ok, msg: text });
    if (onToast) onToast(text, ok ? 'ok' : 'err');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const n = name.trim();
    const em = email.trim();
    const ph = phone.trim();
    const fileErr = validateResumeFile(fileRef.current?.files?.[0]);

    if (!n || !em || !ph || !role) {
      setFeedback(false, 'Please complete all required fields.');
      return;
    }
    if (fileErr) {
      setFeedback(false, fileErr);
      return;
    }
    if (!consent) {
      setFeedback(false, 'Please agree to the Privacy Notice before submitting.');
      return;
    }
    setFeedback(true, `Internal application submitted for ${role}, ${n}. Thank you for applying to join Lumora.`);
    setName('');
    setEmail('');
    setPhone('');
    setRole('Recruiter');
    setLinkedin('');
    setMsg('');
    setConsent(false);
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div
      className={`careers-modal-backdrop${open ? ' open' : ''}`}
      id="internalApplyModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="iaModalHeading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="careers-modal-shell">
        <div className="careers-modal-top">
          <div>
            <h2 className="section-title" id="iaModalHeading" style={{ color: '#ffffff' }}>
              Apply to join Lumora
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <p className="section-sub" style={{ color: 'rgba(244,239,230,0.72)', fontSize: '0.86rem', maxWidth: '34ch' }}>
              Select one of our internal openings and submit your details, LinkedIn profile, and resume.
            </p>
            <button
              type="button"
              className="careers-modal-close"
              id="iaModalCloseBtn"
              aria-label="Close resume upload form"
              onClick={onClose}
            >
              Close &times;
            </button>
          </div>
        </div>
        <form
          className="lumora-form-card framed"
          id="internalApplyForm"
          style={{ marginTop: 0, background: 'linear-gradient(160deg, rgba(16, 28, 44, 0.94), rgba(10, 17, 28, 0.98))' }}
          onSubmit={handleSubmit}
          noValidate
        >
          <i className="corner tl"></i><i className="corner tr"></i><i className="corner bl"></i><i className="corner br"></i>
          <div className="lumora-role-banner">
            <div>
              <div className="k">Applying For Lumora Internal Role</div>
              <div className="v" id="iaRolePreview">{role || 'Recruiter'}</div>
            </div>
            <span className="benefit-pill">Sample</span>
          </div>
          <div className="lumora-form-grid">
            <div className="lumora-field">
              <label className="lumora-label" htmlFor="iaName">Full name <span className="req">*</span></label>
              <input ref={nameRef} className="lumora-input" id="iaName" type="text" placeholder="Samira Nair" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="lumora-field">
              <label className="lumora-label" htmlFor="iaEmail">Email <span className="req">*</span></label>
              <input className="lumora-input" id="iaEmail" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="lumora-field">
              <label className="lumora-label" htmlFor="iaPhone">Phone <span className="req">*</span></label>
              <input className="lumora-input" id="iaPhone" type="tel" placeholder="(555) 123-4567" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            </div>
            <div className="lumora-field">
              <label className="lumora-label" htmlFor="iaRole">Role <span className="req">*</span></label>
              <select className="lumora-select" id="iaRole" value={role} onChange={(e) => setRole(e.target.value)} required>
                <option value="Recruiter">Recruiter &mdash; Hazlet, NJ (Hybrid)</option>
                <option value="Account Manager">Account Manager &mdash; Hazlet, NJ (Hybrid)</option>
                <option value="Talent Sourcer">Talent Sourcer &mdash; Remote</option>
                <option value="Credentialing Specialist">Credentialing Specialist &mdash; Hazlet, NJ</option>
              </select>
            </div>
            <div className="lumora-field full">
              <label className="lumora-label" htmlFor="iaLinkedin">LinkedIn URL (optional)</label>
              <input className="lumora-input" id="iaLinkedin" type="url" placeholder="https://www.linkedin.com/in/your-profile" value={linkedin} onChange={(e) => setLinkedin(e.target.value)} />
            </div>
            <div className="lumora-field full">
              <label className="lumora-label" htmlFor="iaFile">Resume (PDF or DOCX, max 5 MB) <span className="req">*</span></label>
              <div className="lumora-file-box">
                <input
                  ref={fileRef}
                  id="iaFile"
                  type="file"
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  required
                />
              </div>
            </div>
            <div className="lumora-field full">
              <label className="lumora-label" htmlFor="iaMsg">Message (optional)</label>
              <textarea
                className="lumora-textarea"
                id="iaMsg"
                maxLength={1000}
                placeholder="Tell us a bit about your recruiting, sourcing, or account management experience..."
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
              />
              <div className="lumora-counter" id="iaMsgCount">{`${msg.length} / 1000`}</div>
            </div>
            <div className="lumora-field full">
              <label className="lumora-consent">
                <input type="checkbox" id="iaConsent" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
                <span>
                  I agree to the <a href="#contact" className="notice-link">Privacy Notice</a> and consent to my application being reviewed by Lumora.{' '}
                  <span style={{ color: 'var(--bg-accent)' }}>*</span>
                </span>
              </label>
            </div>
            <div className="lumora-field full">
              <div><button type="submit" className="btn-primary">Submit application</button></div>
            </div>
          </div>
          <div className={`lumora-form-status${status.show ? ` show ${status.ok ? 'ok' : 'err'}` : ''}`} id="iaStatus" role="status">
            {status.msg}
          </div>
        </form>
      </div>
    </div>
  );
}
