'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Command,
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
import { useShaderMode, type ShaderMode } from './ShaderContext';

const NAV_LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'Open Source', href: '/#open-source' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/contact' },
];

const CHAPTERS = [
  { id: 'intro', label: '00 / INTRO' },
  { id: 'work', label: '01 / SELECTED WORK' },
  { id: 'open-source', label: '02 / OPEN SOURCE' },
  { id: 'about', label: '03 / PROFILE & STACK' },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { mode, setMode } = useShaderMode();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [chapter, setChapter] = useState('00 / INTRO');

  useEffect(() => {
    if (pathname !== '/') {
      setChapter(pathname.startsWith('/projects/') ? 'ADR / CASE STUDY' : 'DIRECT / CONTACT');
      return;
    }

    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let active = CHAPTERS[0].label;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= y) active = ch.label;
      }
      setChapter(active);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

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
        label: 'Return to Top',
        hint: 'Home',
        action: () => {
          setCmdOpen(false);
          router.push('/');
        },
      },
      {
        id: 'contact',
        label: 'Start a Conversation',
        hint: 'Contact',
        action: () => {
          setCmdOpen(false);
          router.push('/contact');
        },
      },
      {
        id: 'copy-email',
        label: copied ? `Copied ${SITE_CONFIG.email}` : `Copy Email (${SITE_CONFIG.email})`,
        hint: 'Clipboard',
        action: () => {
          copyEmail();
        },
      },
      {
        id: 'toggle-theme',
        label: `Switch to ${theme === 'dark' ? 'Gallery Light' : 'Obsidian Dark'} Mode`,
        hint: 'Appearance',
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
      <header className="hud-top">
        <Link href="/" className="hud-brand" onClick={() => setMobileOpen(false)}>
          <span className="hud-monogram">RK</span>
          <span style={{ fontSize: '0.86rem', fontWeight: 600, letterSpacing: '-0.01em' }}>
            {SITE_CONFIG.name}
          </span>
        </Link>

        <div className="hud-nav-cluster">
          <nav className="hud-nav-links" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hud-link"
                data-active={pathname === item.href ? 'true' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={() => {
              setQuery('');
              setCmdOpen(true);
            }}
            aria-label="Open command menu (⌘K)"
            title="Command Menu (⌘K)"
          >
            <Command size={15} />
          </button>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            className="hud-icon-btn hud-mobile-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </header>

      {/* Bottom Corner HUD — Live Chapter & Interactive Shader Field Controls */}
      <div className="hud-bottom-left font-mono" aria-live="polite">
        <span className="pulse-beacon" aria-hidden="true" />
        <span>{chapter}</span>
      </div>

      <div className="hud-bottom-right font-mono">
        <span style={{ color: 'var(--ink-muted)', marginRight: 2 }}>GLSL</span>
        {(['contours', 'flow', 'still'] as ShaderMode[]).map((m) => (
          <button
            key={m}
            type="button"
            className="shader-pill-btn"
            data-on={mode === m ? 'true' : 'false'}
            onClick={() => setMode(m)}
          >
            {m}
          </button>
        ))}
        <span style={{ color: 'var(--border-strong)', margin: '0 2px' }}>|</span>
        <a
          href={SITE_CONFIG.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          style={{ display: 'inline-flex', color: 'var(--ink-secondary)' }}
        >
          <Github size={14} />
        </a>
        <a
          href={SITE_CONFIG.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          style={{ display: 'inline-flex', color: 'var(--ink-secondary)' }}
        >
          <Linkedin size={14} />
        </a>
      </div>

      {mobileOpen && (
        <div className="mobile-overlay" role="dialog" aria-label="Navigation menu">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="mobile-overlay-link"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}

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
              <Search size={16} color="var(--ink-muted)" />
              <input
                type="text"
                className="cmd-input"
                placeholder="Jump to case study, GitHub, copy email, or toggle theme..."
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="button"
                className="font-mono"
                style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}
                onClick={() => setCmdOpen(false)}
              >
                ESC
              </button>
            </div>
            <div className="cmd-list">
              {commands.map((cmd) => (
                <button
                  key={cmd.id}
                  type="button"
                  className="cmd-item"
                  onClick={cmd.action}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                    {cmd.id === 'copy-email' &&
                      (copied ? <Check size={14} color="var(--signal-green)" /> : <Copy size={14} />)}
                    <span>{cmd.label}</span>
                  </span>
                  <span
                    className="font-mono"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: '0.71rem',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {cmd.hint}
                    {'external' in cmd && cmd.external && <ExternalLink size={11} />}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
