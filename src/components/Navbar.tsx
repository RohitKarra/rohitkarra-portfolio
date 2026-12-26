'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PROJECTS, SITE_CONFIG } from '@/data/portfolio';
import { useTheme } from './ThemeProvider';

const NAV_ITEMS = [
  { label: 'Systems', href: '/#systems' },
  { label: 'Open Source', href: '/#open-source' },
  { label: 'Verification', href: '/#verification' },
  { label: 'Capabilities', href: '/#capabilities' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  const commands = useMemo(() => {
    const projectCmds = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      label: `${p.adrCode} — ${p.title}`,
      hint: p.domain,
      action: () => {
        setCmdOpen(false);
        router.push(`/projects/${p.slug}`);
      },
    }));

    const baseCmds = [
      {
        id: 'home',
        label: 'Overview',
        hint: 'Home',
        action: () => {
          setCmdOpen(false);
          router.push('/');
        },
      },
      {
        id: 'contact',
        label: 'Contact & Availability',
        hint: 'Page',
        action: () => {
          setCmdOpen(false);
          router.push('/contact');
        },
      },
      {
        id: 'copy-email',
        label: copied ? `Copied ${SITE_CONFIG.email}` : `Copy email (${SITE_CONFIG.email})`,
        hint: 'Action',
        action: () => {
          copyEmail();
        },
      },
      {
        id: 'toggle-theme',
        label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`,
        hint: 'Theme',
        action: () => {
          toggleTheme();
          setCmdOpen(false);
        },
      },
      {
        id: 'github',
        label: 'GitHub — RohitKarra',
        hint: 'External',
        external: true,
        action: () => {
          setCmdOpen(false);
          window.open(SITE_CONFIG.github, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'linkedin',
        label: 'LinkedIn — Rohith Reddy Karra',
        hint: 'External',
        external: true,
        action: () => {
          setCmdOpen(false);
          window.open(SITE_CONFIG.linkedin, '_blank', 'noopener,noreferrer');
        },
      },
    ];

    const all = [...projectCmds, ...baseCmds];
    if (!query.trim()) return all;
    const q = query.toLowerCase();
    return all.filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
  }, [query, router, theme, toggleTheme, copied]);

  return (
    <>
      <header className="nav-header">
        <div className="container nav-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Link href="/" className="nav-brand" onClick={() => setMobileOpen(false)}>
              <span>{SITE_CONFIG.name}</span>
            </Link>
            <span className="nav-status font-mono">
              <span className="status-dot" aria-hidden="true" />
              Available · Senior / Staff SRE
            </span>
          </div>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                data-active={pathname === item.href ? 'true' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-kbd-btn font-mono"
              onClick={() => {
                setQuery('');
                setCmdOpen(true);
              }}
              aria-label="Open command menu"
            >
              <span>⌘K</span>
            </button>

            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-icon-btn"
              aria-label="GitHub"
            >
              <Github size={15} />
            </a>

            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-icon-btn"
              aria-label="LinkedIn"
            >
              <Linkedin size={15} />
            </a>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              type="button"
              className="nav-icon-btn mobile-toggle"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="mobile-menu" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {cmdOpen && (
        <div
          className="cmd-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
          onClick={() => setCmdOpen(false)}
        >
          <div className="cmd-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="cmd-input-row">
              <Search size={15} color="var(--text-muted)" />
              <input
                type="text"
                className="cmd-input"
                placeholder="Jump to system, open source, contact, or copy email..."
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="button"
                className="font-mono"
                style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}
                onClick={() => setCmdOpen(false)}
              >
                ESC
              </button>
            </div>
            <div className="cmd-list">
              {commands.length === 0 ? (
                <div
                  style={{
                    padding: '20px 10px',
                    textAlign: 'center',
                    color: 'var(--text-muted)',
                    fontSize: '0.84rem',
                  }}
                >
                  No matches for “{query}”
                </div>
              ) : (
                commands.map((cmd) => (
                  <button
                    key={cmd.id}
                    type="button"
                    className="cmd-item"
                    onClick={cmd.action}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      {cmd.id === 'copy-email' &&
                        (copied ? <Check size={14} color="var(--accent)" /> : <Copy size={14} />)}
                      <span>{cmd.label}</span>
                    </span>
                    <span
                      className="font-mono"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        fontSize: '0.7rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {cmd.hint}
                      {'external' in cmd && cmd.external && <ExternalLink size={11} />}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
