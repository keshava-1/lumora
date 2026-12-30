import React, { useCallback, useEffect, useRef, useState } from 'react';

function validateResumeFile(file) {
  if (!file) return 'Please attach a PDF or DOCX resume (max 5 MB).';
  if (!/\.(pdf|docx)$/i.test(file.name)) return 'Resume must be a PDF or DOCX file.';
  if (file.size > 5 * 1024 * 1024) return 'Resume file size must be 5 MB or less.';
  return null;
}

export function CareerApplyModal({ open, job, originPoint, onClose, onNavigateHomeContact, onToast, prefersReducedMotion }) {
  const shellRef = useRef(null);
  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const phoneInputRef = useRef(null);
  const fileInputRef = useRef(null);
  const consentInputRef = useRef(null);
  const typingTimerRef = useRef(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [consent, setConsent] = useState(false);

  const [resumeReady, setResumeReady] = useState(false);
  const [fileCard, setFileCard] = useState({ show: false, name: '', meta: '', pct: 0 });
  const [dragOver, setDragOver] = useState(false);

  const [invalidFields, setInvalidFields] = useState({});
  const [status, setStatus] = useState({ show: false, ok: false, msg: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitLabel, setSubmitLabel] = useState('Submit application');
  const [isFolding, setIsFolding] = useState(false);
  const [appSent, setAppSent] = useState(false);
  const [sentMsg, setSentMsg] = useState('');
  const [showDiscardBar, setShowDiscardBar] = useState(false);

  const [guideText, setGuideText] = useState('');
  const [guideTone, setGuideTone] = useState('info'); // 'info' | 'error' | 'success'
  const [pointedField, setPointedField] = useState(null);
  const suppressNextFocusGuideRef = useRef(false);

  const speakGuide = useCallback(
    (text, tone = 'info', pointTo = null) => {
      setGuideTone(tone);
      setPointedField(pointTo);
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
      if (prefersReducedMotion) {
        setGuideText(text);
        return;
      }
      setGuideText('');
      let i = 0;
      typingTimerRef.current = setInterval(() => {
        i += 1;
        setGuideText(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(typingTimerRef.current);
          typingTimerRef.current = null;
        }
      }, 16);
    },
    [prefersReducedMotion]
  );

  const resetModalState = useCallback(() => {
    setName('');
    setEmail('');
    setPhone('');
    setNote('');
    setConsent(false);
    setResumeReady(false);
    setFileCard({ show: false, name: '', meta: '', pct: 0 });
    setInvalidFields({});
    setStatus({ show: false, ok: false, msg: '' });
    setIsSubmitting(false);
    setSubmitLabel('Submit application');
    setIsFolding(false);
    setAppSent(false);
    setSentMsg('');
    setShowDiscardBar(false);
    setPointedField(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, []);

  useEffect(() => {
    if (!open) return;
    resetModalState();
    const roleName = job?.title || 'this role';
    speakGuide(`You're applying for ${roleName}. It takes a few steps.`, 'info', null);

    const shell = shellRef.current;
    if (shell) {
      if (originPoint && !prefersReducedMotion) {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        shell.style.setProperty('--from-x', `${Math.round(originPoint.x - cx)}px`);
        shell.style.setProperty('--from-y', `${Math.round(originPoint.y - cy)}px`);
      } else {
        shell.style.setProperty('--from-x', '0px');
        shell.style.setProperty('--from-y', '24px');
      }
    }
    const id = setTimeout(() => shellRef.current?.focus({ preventScroll: true }), 80);
    return () => {
      clearTimeout(id);
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    };
  }, [open, job?.id, job?.title, originPoint, prefersReducedMotion, resetModalState, speakGuide]);

  const nameValid = name.trim().length >= 2;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const phoneValid = phone.replace(/\D/g, '').length >= 7;
  const fileValid = resumeReady && !validateResumeFile(fileInputRef.current?.files?.[0]);

  const doneCount = [nameValid, emailValid, phoneValid, fileValid, consent].filter(Boolean).length;

  const isPartlyFilled = !appSent && Boolean(
    name.trim() ||
      email.trim() ||
      phone.trim() ||
      note.trim() ||
      fileInputRef.current?.files?.length ||
      consent
  );

  const requestClose = useCallback(() => {
    if (isSubmitting) return;
    if (isPartlyFilled) {
      setShowDiscardBar(true);
      return;
    }
    setShowDiscardBar(false);
    onClose();
  }, [isSubmitting, isPartlyFilled, onClose]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') requestClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, requestClose]);

  const triggerShake = (fieldKey) => {
    setInvalidFields((prev) => ({ ...prev, [fieldKey]: false }));
    requestAnimationFrame(() => {
      setInvalidFields((prev) => ({ ...prev, [fieldKey]: true }));
    });
  };

  const handleSelectedFile = (file) => {
    setResumeReady(false);
    if (!file) {
      setFileCard({ show: false, name: '', meta: '', pct: 0 });
      return;
    }
    const err = validateResumeFile(file);
    if (err) {
      setFileCard({ show: false, name: '', meta: '', pct: 0 });
      triggerShake('file');
      setStatus({ show: true, ok: false, msg: err });
      speakGuide(err, 'error', 'file');
      if (onToast) onToast(err, 'err');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setStatus({ show: false, ok: false, msg: '' });
    setInvalidFields((prev) => ({ ...prev, file: false }));
    const kb =
      file.size >= 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`;
    setFileCard({ show: true, name: file.name, meta: `${kb} · 0%`, pct: 0 });

    const reader = new FileReader();
    reader.onprogress = (ev) => {
      if (ev.lengthComputable) {
        const pct = Math.min(99, Math.round((ev.loaded / ev.total) * 100));
        setFileCard({ show: true, name: file.name, meta: `${kb} · ${pct}%`, pct });
      }
    };
    reader.onload = () => {
      setResumeReady(true);
      setFileCard({ show: true, name: file.name, meta: `${kb} · Ready`, pct: 100 });
    };
    reader.onerror = () => {
      setResumeReady(false);
      const errMsg = 'Could not read resume file. Please try again.';
      setStatus({ show: true, ok: false, msg: errMsg });
      speakGuide(errMsg, 'error', 'file');
      if (onToast) onToast(errMsg, 'err');
    };
    reader.readAsArrayBuffer(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    const fileErr = validateResumeFile(fileInputRef.current?.files?.[0]);

    if (!nameValid) triggerShake('name');
    if (!emailValid) triggerShake('email');
    if (!phoneValid) triggerShake('phone');
    if (fileErr) triggerShake('file');

    if (!nameValid) {
      const m = 'Please enter your full name (at least 2 characters).';
      setStatus({ show: true, ok: false, msg: m });
      speakGuide(m, 'error', 'name');
      suppressNextFocusGuideRef.current = true;
      nameInputRef.current?.focus();
      if (onToast) onToast(m, 'err');
      return;
    }
    if (!emailValid) {
      const m = 'Please enter a valid email address (for example, name@email.com).';
      setStatus({ show: true, ok: false, msg: m });
      speakGuide(m, 'error', 'email');
      suppressNextFocusGuideRef.current = true;
      emailInputRef.current?.focus();
      if (onToast) onToast(m, 'err');
      return;
    }
    if (!phoneValid) {
      const m = 'Please enter a valid phone number with country code (at least 7 digits).';
      setStatus({ show: true, ok: false, msg: m });
      speakGuide(m, 'error', 'phone');
      suppressNextFocusGuideRef.current = true;
      phoneInputRef.current?.focus();
      if (onToast) onToast(m, 'err');
      return;
    }
    if (fileErr) {
      setStatus({ show: true, ok: false, msg: fileErr });
      speakGuide('Upload a PDF or DOCX resume, up to 5 MB.', 'error', 'file');
      suppressNextFocusGuideRef.current = true;
      fileInputRef.current?.focus();
      if (onToast) onToast(fileErr, 'err');
      return;
    }
    if (!consent) {
      const m = 'Please agree to the Privacy Notice before submitting.';
      setStatus({ show: true, ok: false, msg: m });
      speakGuide('Please read the Privacy Notice, then tick the box.', 'error', 'consent');
      suppressNextFocusGuideRef.current = true;
      consentInputRef.current?.focus();
      if (onToast) onToast(m, 'err');
      return;
    }

    setIsSubmitting(true);
    setStatus({ show: false, ok: false, msg: '' });
    speakGuide('Sending your application...', 'info', null);

    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (!navigator.onLine || window.LUMORA_SIMULATE_APPLY_FAIL) {
            reject(new Error("That didn't send. Your details are safe here. Please retry."));
          } else {
            resolve({ ok: true });
          }
        }, prefersReducedMotion ? 200 : 900);
      });

      setIsSubmitting(false);
      const roleTitle = job?.title || 'this role';
      setSentMsg(`Thank you, ${name.trim()}. Your application for ${roleTitle} has been received — we will follow up at ${email.trim()}.`);
      speakGuide('Application sent!', 'success', null);

      if (prefersReducedMotion) {
        setAppSent(true);
      } else {
        setIsFolding(true);
        setTimeout(() => {
          setIsFolding(false);
          setAppSent(true);
        }, 520);
      }
    } catch {
      setIsSubmitting(false);
      setSubmitLabel('Retry');
      const failMsg = "That didn't send. Your details are safe here. Please retry.";
      setStatus({ show: true, ok: false, msg: failMsg });
      speakGuide(failMsg, 'error', null);
      if (onToast) onToast(failMsg, 'err');
    }
  };

  const handleShellPointerMove = (e) => {
    if (prefersReducedMotion || !shellRef.current) return;
    const r = shellRef.current.getBoundingClientRect();
    shellRef.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    shellRef.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div
      className={`careers-modal-backdrop${open ? ' open' : ''}`}
      id="careersApplyModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="careersModalHeading"
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      <div className="apply-modal-shell" id="applyModalShell" ref={shellRef} tabIndex={-1} onPointerMove={handleShellPointerMove}>
        <aside className="apply-modal-aside">
          <div className="apply-aside-top">
            <div className="apply-aside-meta" id="cmRoleMeta">
              {job ? `${job.id} · ${job.sector}` : 'LUM-101 · Healthcare'}
            </div>
            <div className="apply-aside-role" id="careersModalRoleTitle">
              {job ? job.title : 'Allied Health Coordinator'}
            </div>
            <p className="apply-aside-sub" id="cmRoleLocType">
              {job ? `${job.location} · ${job.type}` : 'Hazlet, NJ (Hybrid) · Full-Time · Direct Hire'}
            </p>
          </div>

          <div className="apply-guide-stage" aria-live="polite">
            <div className={`apply-guide-bubble tone-${guideTone}`}>
              <span className="apply-guide-kicker">Lumora Guide</span>
              <p id="cmGuideMessage">{guideText}</p>
            </div>
            <div className="apply-aside-art apply-guide-character">
              <img id="cmCharImg" src="assets/character.png" alt="Lumora guide character" />
            </div>
          </div>

          <p className="apply-aside-sub apply-aside-hint" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', opacity: 0.78 }}>
            PDF or DOCX resume (max 5 MB).
          </p>
        </aside>

        <div className={`apply-modal-main${isFolding ? ' is-folding' : ''}`} id="applyModalMain">
          <div className="apply-progress-track" aria-hidden="true">
            <div className="apply-progress-fill" id="cmProgressFill" style={{ width: `${(doneCount / 5) * 100}%` }}></div>
          </div>
          <div className="apply-modal-header">
            <h2 className="section-title" id="careersModalHeading" style={{ fontSize: 'clamp(1.55rem, 2.4vw, 2rem)', color: '#ffffff' }}>
              Apply for this role
            </h2>
            <button
              type="button"
              className="careers-modal-close"
              id="careersModalCloseBtn"
              aria-label="Close application form"
              onClick={requestClose}
            >
              Close &times;
            </button>
          </div>
          <div className={`apply-discard-bar${showDiscardBar ? ' show' : ''}`} id="cmDiscardBar" role="alert">
            <span>You have unsaved details. Discard application?</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="cm-file-remove"
                id="cmKeepEditingBtn"
                style={{ borderColor: 'rgba(255,255,255,0.3)' }}
                onClick={() => setShowDiscardBar(false)}
              >
                Keep editing
              </button>
              <button
                type="button"
                className="cm-file-remove"
                id="cmConfirmDiscardBtn"
                style={{ borderColor: '#ef4444', color: '#fecaca' }}
                onClick={() => {
                  setShowDiscardBar(false);
                  onClose();
                }}
              >
                Discard
              </button>
            </div>
          </div>

          <form
            id="careersModalForm"
            style={{ display: appSent ? 'none' : 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0 }}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="apply-modal-scroll">
              <div className="lumora-form-grid">
                <div
                  className={`lumora-field lumora-float${nameValid ? ' is-valid' : ''}${!nameValid && invalidFields.name ? ' is-invalid' : ''}${pointedField === 'name' ? ' is-guide-pointed' : ''}`}
                  id="cmFieldName"
                >
                  <input
                    ref={nameInputRef}
                    className="lumora-input"
                    id="cmName"
                    type="text"
                    placeholder=" "
                    value={name}
                    onFocus={() => {
                      if (suppressNextFocusGuideRef.current) {
                        suppressNextFocusGuideRef.current = false;
                        return;
                      }
                      speakGuide('Enter your full name.', 'info', 'name');
                    }}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <label htmlFor="cmName">Full name <span className="req">*</span></label>
                  <svg className="field-tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div
                  className={`lumora-field lumora-float${emailValid ? ' is-valid' : ''}${!emailValid && invalidFields.email ? ' is-invalid' : ''}${pointedField === 'email' ? ' is-guide-pointed' : ''}`}
                  id="cmFieldEmail"
                >
                  <input
                    ref={emailInputRef}
                    className="lumora-input"
                    id="cmEmail"
                    type="email"
                    placeholder=" "
                    value={email}
                    onFocus={() => {
                      if (suppressNextFocusGuideRef.current) {
                        suppressNextFocusGuideRef.current = false;
                        return;
                      }
                      speakGuide('Use an email you check often.', 'info', 'email');
                    }}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <label htmlFor="cmEmail">Email <span className="req">*</span></label>
                  <svg className="field-tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div
                  className={`lumora-field full lumora-float${phoneValid ? ' is-valid' : ''}${!phoneValid && invalidFields.phone ? ' is-invalid' : ''}${pointedField === 'phone' ? ' is-guide-pointed' : ''}`}
                  id="cmFieldPhone"
                >
                  <input
                    ref={phoneInputRef}
                    className="lumora-input"
                    id="cmPhone"
                    type="tel"
                    placeholder=" "
                    value={phone}
                    onFocus={() => {
                      if (suppressNextFocusGuideRef.current) {
                        suppressNextFocusGuideRef.current = false;
                        return;
                      }
                      speakGuide('Add your number with country code.', 'info', 'phone');
                    }}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                  <label htmlFor="cmPhone">Phone <span className="req">*</span></label>
                  <svg className="field-tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div
                  className={`lumora-field full${fileValid ? ' is-valid' : ''}${!fileValid && invalidFields.file ? ' is-invalid' : ''}${pointedField === 'file' ? ' is-guide-pointed' : ''}`}
                  id="cmFieldFile"
                >
                  <label className="lumora-label" htmlFor="cmFile">Resume (PDF or DOCX, max 5 MB) <span className="req">*</span></label>
                  <div
                    className={`cm-dropzone${dragOver ? ' is-dragover' : ''}`}
                    id="cmDropzone"
                    tabIndex={0}
                    onFocus={() => speakGuide('Upload a PDF or DOCX, up to 5 MB.', 'info', 'file')}
                    onClick={() => speakGuide('Upload a PDF or DOCX, up to 5 MB.', 'info', 'file')}
                    onDragEnter={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={(e) => { e.preventDefault(); setDragOver(false); }}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragOver(false);
                      const file = e.dataTransfer?.files?.[0];
                      if (file && fileInputRef.current) {
                        try {
                          const dt = new DataTransfer();
                          dt.items.add(file);
                          fileInputRef.current.files = dt.files;
                        } catch (_) {}
                        handleSelectedFile(file);
                      }
                    }}
                  >
                    <input
                      ref={fileInputRef}
                      id="cmFile"
                      type="file"
                      accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onFocus={() => {
                        if (suppressNextFocusGuideRef.current) {
                          suppressNextFocusGuideRef.current = false;
                          return;
                        }
                        speakGuide('Upload a PDF or DOCX, up to 5 MB.', 'info', 'file');
                      }}
                      onChange={(e) => handleSelectedFile(e.target.files?.[0])}
                      required
                    />
                    <div className="cm-dropzone-text">
                      Drag &amp; drop your resume here, or <strong>browse file</strong>
                    </div>
                  </div>
                  <div className={`cm-file-card${fileCard.show ? ' show' : ''}`} id="cmFileCard">
                    <div className="cm-file-row">
                      <div style={{ minWidth: 0 }}>
                        <div className="cm-file-name" id="cmFileName">{fileCard.name || 'resume.pdf'}</div>
                        <div className="cm-file-meta" id="cmFileMeta">{fileCard.meta || '0 KB · 0%'}</div>
                      </div>
                      <button
                        type="button"
                        className="cm-file-remove"
                        id="cmFileRemoveBtn"
                        onClick={() => {
                          if (fileInputRef.current) fileInputRef.current.value = '';
                          handleSelectedFile(null);
                        }}
                      >
                        Remove
                      </button>
                    </div>
                    <div className="cm-file-prog-track">
                      <div className="cm-file-prog-bar" id="cmFileProgBar" style={{ width: `${fileCard.pct}%` }}></div>
                    </div>
                  </div>
                </div>
                <div className={`lumora-field full lumora-float${pointedField === 'note' ? ' is-guide-pointed' : ''}`} id="cmFieldNote">
                  <textarea
                    className="lumora-textarea"
                    id="cmNote"
                    maxLength={1000}
                    placeholder=" "
                    value={note}
                    onFocus={() => speakGuide('Optional: share availability or licences.', 'info', 'note')}
                    onChange={(e) => setNote(e.target.value)}
                  />
                  <label htmlFor="cmNote">Short note (optional)</label>
                  <div className="lumora-counter" id="cmNoteCount">{`${note.length} / 1000`}</div>
                </div>
                <div className={`lumora-field full${pointedField === 'consent' ? ' is-guide-pointed' : ''}`} id="cmFieldConsent">
                  <label className="lumora-consent">
                    <input
                      ref={consentInputRef}
                      type="checkbox"
                      id="cmConsent"
                      checked={consent}
                      onFocus={() => {
                        if (suppressNextFocusGuideRef.current) {
                          suppressNextFocusGuideRef.current = false;
                          return;
                        }
                        speakGuide('Please read the Privacy Notice, then tick the box.', 'info', 'consent');
                      }}
                      onChange={(e) => setConsent(e.target.checked)}
                      required
                    />
                    <span>
                      I agree to the{' '}
                      <a
                        href="#contact"
                        className="notice-link"
                        id="cmPrivacyLink"
                        onClick={(e) => {
                          e.preventDefault();
                          setShowDiscardBar(false);
                          onClose();
                          onNavigateHomeContact();
                        }}
                      >
                        Privacy Notice
                      </a>{' '}
                      and consent to my application being reviewed. <span style={{ color: 'var(--bg-accent)' }}>*</span>
                    </span>
                  </label>
                </div>
              </div>
              <div className={`lumora-form-status${status.show ? ` show ${status.ok ? 'ok' : 'err'}` : ''}`} id="cmStatus" role="status">
                {status.msg}
              </div>
            </div>

            <div className="apply-modal-footer">
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--surface-subtle)' }} id="cmProgressText">
                {`${doneCount} / 5 required`}
              </span>
              <button
                type="submit"
                className={`btn-primary cm-submit-btn${isSubmitting ? ' is-loading' : ''}`}
                id="cmSubmitBtn"
              >
                <span className="cm-btn-label" id="cmSubmitLabel">{submitLabel}</span>
                <span className="cm-btn-spinner" aria-hidden="true"></span>
              </button>
            </div>
          </form>

          <div className={`apply-sent-stage${appSent ? ' show' : ''}`} id="cmSentStage" aria-live="polite">
            <div className="apply-postbox-scene" aria-hidden="true">
              <svg className="apply-postbox-svg" width="76" height="76" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 22V10a8 8 0 0 1 16 0v12" />
                <line x1="2" y1="22" x2="22" y2="22" />
                <line x1="8" y1="10" x2="16" y2="10" />
              </svg>
              <svg className="apply-fly-env" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <h3 className="section-title" style={{ color: '#ffffff', fontSize: '2rem' }}>Application sent</h3>
            <p className="section-sub" id="cmSentMsg" style={{ color: 'rgba(244,239,230,0.8)', maxWidth: '42ch' }}>
              {sentMsg}
            </p>
            <button
              type="button"
              className="btn-primary"
              id="cmSentDoneBtn"
              style={{ marginTop: '8px' }}
              onClick={onClose}
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
