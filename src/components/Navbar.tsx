'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import {
  Command,
  Copy,
  Check,
  ExternalLink,
  Github,
  Linkedin,
  Menu,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { PROJECTS, SITE_CONFIG } from '@/data/portfolio';
import { useTheme } from './ThemeProvider';

const NAV_ITEMS = [
  { label: 'Systems', href: '/#systems' },
  { label: 'Runbook Lab', href: '/#lab' },
  { label: 'Open Source', href: '/#open-source' },
  { label: 'Architecture', href: '/#capabilities' },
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
      label: `${p.adrCode} · ${p.title}`,
      hint: p.domain,
      action: () => {
        setCmdOpen(false);
        router.push(`/projects/${p.slug}`);
      },
    }));

    const baseCmds = [
      {
        id: 'home',
        label: 'Go to Overview',
        hint: 'Home',
        action: () => {
          setCmdOpen(false);
          router.push('/');
        },
      },
      {
        id: 'lab',
        label: 'Jump to Interactive SRE Runbook Lab',
        hint: 'Section',
        action: () => {
          setCmdOpen(false);
          router.push('/#lab');
        },
      },
      {
        id: 'contact',
        label: 'Open Contact & Availability',
        hint: 'Page',
        action: () => {
          setCmdOpen(false);
          router.push('/contact');
        },
      },
      {
        id: 'copy-email',
        label: copied ? `Copied ${SITE_CONFIG.email}` : `Copy Email (${SITE_CONFIG.email})`,
        hint: 'Action',
        action: () => {
          copyEmail();
        },
      },
      {
        id: 'toggle-theme',
        label: `Switch to ${theme === 'dark' ? 'Paper Light' : 'Obsidian Dark'} Theme`,
        hint: 'Theme',
        action: () => {
          toggleTheme();
          setCmdOpen(false);
        },
      },
      {
        id: 'github',
        label: 'Open GitHub Profile (github.com/RohitKarra)',
        hint: 'External',
        external: true,
        action: () => {
          setCmdOpen(false);
          window.open(SITE_CONFIG.github, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn Profile',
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
      <header className="topbar-wrap">
        <div className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Link href="/" className="brand-link" onClick={() => setMobileOpen(false)}>
              <span className="brand-badge font-mono">RK</span>
              <span>{SITE_CONFIG.name}</span>
            </Link>
            <span className="status-pill font-mono">
              <span className="status-dot" />
              SLO 99.99% · AVAILABLE
            </span>
          </div>

          <nav className="topbar-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="topbar-link"
                data-active={pathname === item.href ? 'true' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="topbar-actions">
            <button
              type="button"
              className="cmd-trigger"
              onClick={() => {
                setQuery('');
                setCmdOpen(true);
              }}
              aria-label="Open command palette"
            >
              <Command size={14} />
              <span className="cmd-label">Commands</span>
              <span className="kbd font-mono">⌘K</span>
            </button>

            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="GitHub"
            >
              <Github size={17} />
            </a>

            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
            </a>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="topbar-link"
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
          aria-label="Command palette"
          onClick={() => setCmdOpen(false)}
        >
          <div className="cmd-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="cmd-input-row">
              <Search size={17} color="var(--text-muted)" />
              <input
                type="text"
                className="cmd-input"
                placeholder="Jump to architecture ADR, runbook, GitHub, or copy email..."
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="button"
                className="kbd font-mono"
                onClick={() => setCmdOpen(false)}
              >
                ESC
              </button>
            </div>
            <div className="cmd-list">
              {commands.length === 0 ? (
                <div style={{ padding: '24px 12px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                  No matching commands for “{query}”
                </div>
              ) : (
                commands.map((cmd) => (
                  <button
                    key={cmd.id}
                    type="button"
                    className="cmd-item"
                    onClick={cmd.action}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                      {cmd.id === 'copy-email' ? (
                        copied ? <Check size={15} color="var(--emerald)" /> : <Copy size={15} />
                      ) : (
                        <Terminal size={14} color="var(--amber)" />
                      )}
                      <span>{cmd.label}</span>
                    </span>
                    <span
                      className="font-mono"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: '0.72rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {cmd.hint}
                      {'external' in cmd && cmd.external && <ExternalLink size={12} />}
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
