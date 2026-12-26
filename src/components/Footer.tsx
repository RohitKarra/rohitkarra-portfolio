import Link from 'next/link';
import { SITE_CONFIG } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong style={{ color: 'var(--text-primary)' }}>{SITE_CONFIG.fullName}</strong>
          <span> · DevOps, SRE &amp; Cloud Platform Engineering</span>
        </div>

        <div className="font-mono" style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <a href={SITE_CONFIG.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <Link href="/contact">Contact</Link>
          <span style={{ color: 'var(--text-muted)' }}>⌘K</span>
        </div>
      </div>
    </footer>
  );
}
