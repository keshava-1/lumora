import React from 'react';

export function Opener({ show, wipeUp }) {
  const cls = ['opener', show ? 'show' : '', wipeUp ? 'wipe-up' : ''].filter(Boolean).join(' ');
  return (
    <div className={cls} id="opener" aria-hidden="true">
      <div className="opener-inner">
        <div className="opener-kicker">Lumora — Nine Practices</div>
        <div className="opener-word">INDUSTRIES</div>
      </div>
    </div>
  );
}
