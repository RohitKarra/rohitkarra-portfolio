'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '@/data/portfolio';
import { useTheme } from './ThemeProvider';

const NAV_LINKS = [
  { label: 'Projects', href: '/#project-1' },
  { label: 'Open Source', href: '/projects/open-source' },
  { label: 'Details', href: '/#details' },
  { label: 'Contact', href: '/contact' },
];

function ThemeToggleButton({ mobile = false }: { mobile?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle"
      data-mobile={mobile ? 'true' : undefined}
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
    >
      <svg aria-hidden="true" width="32" height="32" viewBox="0 0 38 38">
        <defs>
          <mask id={mobile ? 'rk-theme-mask-mobile' : 'rk-theme-mask-desktop'}>
            <circle cx="19" cy="19" r="13" fill="#ffffff" />
            <circle
              cx="25"
              cy="14"
              r="9"
              fill="#000000"
              style={{
                transform: isDark ? 'none' : 'translate3d(14px, -14px, 0)',
                transition: 'transform 0.55s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            />
          </mask>
        </defs>
        <path
          d="M19 3v7M19 35v-7M32.856 11l-6.062 3.5M5.144 27l6.062-3.5M5.144 11l6.062 3.5M32.856 27l-6.062-3.5"
          stroke="currentColor"
          fill="none"
          strokeLinecap="round"
          strokeWidth="3"
          strokeDasharray="7 7"
          style={{
            strokeDashoffset: isDark ? 7 : 0,
            opacity: isDark ? 0 : 1,
            transition: 'stroke-dashoffset 0.5s ease, opacity 0.5s ease',
          }}
        />
        <circle
          cx="19"
          cy="19"
          r="11"
          fill="currentColor"
          mask={`url(#${mobile ? 'rk-theme-mask-mobile' : 'rk-theme-mask-desktop'})`}
          style={{
            transform: isDark ? 'scale(1)' : 'scale(0.6)',
            transformOrigin: 'center',
            transition: 'transform 0.55s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />
      </svg>
    </button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <Link
          href="/#intro"
          className="navbar-logo"
          aria-label="Rohith Karra — Home"
          onClick={() => setMenuOpen(false)}
        >
          <svg
            aria-hidden="true"
            className="monogram"
            width="46"
            height="30"
            viewBox="0 0 64 38"
          >
            <defs>
              <clipPath id="rk-monogram-clip">
                <path d="M2 3h16.5c7.2 0 11.8 4 11.8 10.4 0 5.2-3 8.8-7.9 10L31.2 35h-8.6l-7.8-11H9.8V35H2V3Zm7.8 6.4v8.2h7.6c3 0 4.8-1.5 4.8-4.1s-1.8-4.1-4.8-4.1H9.8ZM36 3h7.8v14.8L55 3h9L51.8 18.6 64 35h-9.4L45.8 22.8 43.8 25V35H36V3Z" />
              </clipPath>
            </defs>
            <rect clipPath="url(#rk-monogram-clip)" width="100%" height="100%" />
            <g clipPath="url(#rk-monogram-clip)">
              <rect className="monogram-highlight" width="100%" height="100%" />
            </g>
          </svg>
        </Link>

        <nav className="navbar-nav" aria-label="Primary">
          <div className="navbar-list">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === pathname ||
                (item.href.startsWith('/projects') && pathname === item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="navbar-link"
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="navbar-icons">
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-icon-link"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} strokeWidth={1.8} />
            </a>
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-icon-link"
              aria-label="GitHub"
            >
              <Github size={20} strokeWidth={1.8} />
            </a>
          </div>
        </nav>
      </header>

      <ThemeToggleButton />

      <button
        type="button"
        className="mobile-menu-toggle"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((v) => !v)}
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      <div className="mobile-nav-drawer" data-visible={menuOpen ? 'true' : 'false'}>
        {NAV_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="mobile-nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}

        <div className="mobile-nav-icons">
          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-icon-link"
            aria-label="LinkedIn"
          >
            <Linkedin size={22} />
          </a>
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-icon-link"
            aria-label="GitHub"
          >
            <Github size={22} />
          </a>
        </div>

        <ThemeToggleButton mobile />
      </div>
    </>
  );
}
