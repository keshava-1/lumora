import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { INDUSTRIES } from '../data/industries';
import { playGuideChime } from '../utils/guideSound';

export function CharacterGuide({
  activePage,
  industryIndex,
  hidden,
  onOpenHiringEnquiry,
  onNavigate,
  onExplainingChange,
  prefersReducedMotion,
}) {
  const [minimized, setMinimized] = useState(false);
  const [muted, setMuted] = useState(true); // Sound off by default
  const [typedText, setTypedText] = useState('');
  const [visible, setVisible] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);

  const seenKeysRef = useRef(new Set());
  const typingTimerRef = useRef(null);

  const ind = INDUSTRIES[(industryIndex + INDUSTRIES.length) % INDUSTRIES.length];

  const { messageKey, fullMessage, showHomeActions } = useMemo(() => {
    if (activePage === 'home') {
      return {
        messageKey: 'home',
        fullMessage: 'Welcome to Lumora. Are you hiring or looking for a job?',
        showHomeActions: true,
      };
    }
    if (activePage === 'industries') {
      const roleNames = ind.roles.map((r) => r.name).join(', ');
      return {
        messageKey: `industries-${ind.slug}`,
        fullMessage: `${ind.name}: ${roleNames}.`,
        showHomeActions: false,
      };
    }
    if (activePage === 'services') {
      return {
        messageKey: 'services',
        fullMessage:
          'Contract: short-term or project specialists.\nContract-to-Direct: try on the job before hiring.\nDirect: permanent, full-time placement.',
        showHomeActions: false,
      };
    }
    if (activePage === 'clients') {
      return {
        messageKey: 'clients',
        fullMessage: 'Here are organisations listed in our company profile.',
        showHomeActions: false,
      };
    }
    return {
      messageKey: 'careers',
      fullMessage: "Choose a role and press Apply. I'll guide you.",
      showHomeActions: false,
    };
  }, [activePage, ind]);

  const startTyping = useCallback(
    (text) => {
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
      if (prefersReducedMotion) {
        setTypedText(text);
        return;
      }
      setTypedText('');
      let idx = 0;
      typingTimerRef.current = setInterval(() => {
        idx += 1;
        setTypedText(text.slice(0, idx));
        if (idx >= text.length) {
          clearInterval(typingTimerRef.current);
          typingTimerRef.current = null;
        }
      }, 18);
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    if (hidden) return;
    const isReplay = replayNonce > 0;
    const alreadySeen = seenKeysRef.current.has(messageKey);

    if (alreadySeen && !isReplay) {
      setVisible(false);
      return;
    }

    setVisible(true);
    setMinimized(false);
    startTyping(fullMessage);
    if (!muted) playGuideChime('msg');

    const markSeenTimer = setTimeout(() => {
      seenKeysRef.current.add(messageKey);
    }, 250);

    return () => {
      clearTimeout(markSeenTimer);
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    };
  }, [messageKey, fullMessage, hidden, replayNonce, muted, startTyping]);

  useEffect(() => {
    setReplayNonce(0);
  }, [messageKey]);

  useEffect(() => {
    if (onExplainingChange) {
      onExplainingChange(!hidden && visible && !minimized);
    }
  }, [hidden, visible, minimized, onExplainingChange]);

  if (hidden) return null;

  const handleReplay = () => {
    setMinimized(false);
    setVisible(true);
    setReplayNonce((n) => n + 1);
    startTyping(fullMessage);
    if (!muted) playGuideChime('msg');
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (!next) playGuideChime('msg');
  };

  if (minimized || !visible) {
    return (
      <div className="guide-dock is-minimized" aria-label="Lumora Guide">
        <button
          type="button"
          className={activePage === 'home' ? 'guide-ctrl-btn guide-reopen-pill' : 'guide-mini-btn'}
          aria-label="Open Lumora Guide"
          title="Open guide"
          onClick={() => {
            setMinimized(false);
            setVisible(true);
            startTyping(fullMessage);
            if (!muted) playGuideChime('msg');
          }}
        >
          {activePage === 'home' ? (
            'Guide'
          ) : (
            <img src="assets/character.png" alt="Lumora guide character" />
          )}
        </button>
      </div>
    );
  }

  return (
    <aside className="guide-dock" aria-label="Lumora Guide" aria-live="polite">
      <div className="guide-bubble">
        <div className="guide-controls">
          <span className="guide-badge">Guide</span>
          <div className="guide-ctrl-btns">
            <button
              type="button"
              className="guide-ctrl-btn"
              onClick={handleReplay}
              aria-label="Replay guide message"
              title="Replay"
            >
              Replay
            </button>
            <button
              type="button"
              className="guide-ctrl-btn"
              onClick={handleToggleMute}
              aria-label={muted ? 'Unmute guide sound' : 'Mute guide sound'}
              aria-pressed={!muted}
              title={muted ? 'Unmute' : 'Mute'}
            >
              {muted ? 'Muted' : 'Sound On'}
            </button>
            <button
              type="button"
              className="guide-ctrl-btn"
              onClick={() => setMinimized(true)}
              aria-label="Minimise guide"
              title="Minimise"
            >
              &minus;
            </button>
          </div>
        </div>

        <p className="guide-text">{typedText}</p>

        {showHomeActions && (
          <div className="guide-actions">
            <button
              type="button"
              className="guide-action-btn primary"
              onClick={() => {
                setMinimized(true);
                onOpenHiringEnquiry();
              }}
            >
              I&rsquo;m hiring
            </button>
            <button
              type="button"
              className="guide-action-btn"
              onClick={() => {
                setMinimized(true);
                onNavigate('careers');
              }}
            >
              Find a job
            </button>
          </div>
        )}
      </div>

      <button
        type="button"
        className="guide-avatar-btn"
        aria-label="Minimise Lumora Guide"
        onClick={() => setMinimized(true)}
      >
        <img src="assets/character.png" alt="Lumora guide character" />
      </button>
    </aside>
  );
}
