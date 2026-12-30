import React, { useRef } from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'industries', label: 'Industries' },
  { id: 'services', label: 'Services' },
  { id: 'clients', label: 'Clients' },
  { id: 'careers', label: 'Careers' },
];

export function Navbar({ activePage, onNavigate, theme, onToggleTheme }) {
  const pillRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = pillRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
    el.style.setProperty('--lit', '1');
  };

  const handleMouseLeave = () => {
    const el = pillRef.current;
    if (el) el.style.setProperty('--lit', '0');
  };

  return (
    <nav id="topnav" aria-label="Primary navigation">
      <div
        className="pillbar"
        id="pillbar"
        ref={pillRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <a
          href="#home"
          className="brand"
          id="navBrand"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          Lumora<span>.</span>
        </a>
        <div className="center">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={activePage === item.id ? 'active' : ''}
              data-nav={item.id}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="right">
          <span className="status-pill">
            <span className="status-dot"></span>lumora@hr ~ $ online
          </span>
          <button
            type="button"
            className="theme-btn"
            id="themeToggleBtn"
            onClick={onToggleTheme}
          >
            {theme === 'light' ? 'Night' : 'Daylight'}
          </button>
        </div>
      </div>
    </nav>
  );
}
