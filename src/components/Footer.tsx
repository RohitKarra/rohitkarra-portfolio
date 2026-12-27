import Link from 'next/link';
import { SITE_CONFIG } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <span className="font-mono">
          © {new Date().getFullYear()} {SITE_CONFIG.fullName} · Built with Next.js &amp; WebGL GLSL
        </span>

        <div className="font-mono" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <a href={SITE_CONFIG.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
