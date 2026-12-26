import Link from 'next/link';
import { SITE_CONFIG } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} {SITE_CONFIG.fullName}. </span>
      <Link href="/humans.txt" className="inline-link">
        Crafted for reliability &amp; scale
      </Link>
    </footer>
  );
}
