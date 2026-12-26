import Link from 'next/link';
import { SITE_CONFIG } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span className="font-mono">
          © {new Date().getFullYear()} {SITE_CONFIG.fullName}
        </span>

        <div className="font-mono" style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <a href={SITE_CONFIG.github} target="_blank" rel="noopener noreferrer" className="nav-link">
            GitHub
          </a>
          <a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer" className="nav-link">
            LinkedIn
          </a>
          <Link href="/contact" className="nav-link">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
