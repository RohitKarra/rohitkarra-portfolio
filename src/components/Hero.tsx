import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, Terminal } from 'lucide-react';
import { HERO_SLOS, SITE_CONFIG } from '@/data/portfolio';
import { CloudMesh3D } from './CloudMesh3D';

export function Hero() {
  return (
    <section className="hero-band">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="eyebrow font-mono">
              <Terminal size={14} />
              <span>SITE RELIABILITY · CLOUD PLATFORM · DEVSECOPS</span>
            </div>

            <h1 className="hero-h1">
              Engineering <span className="serif-accent">resilient</span> cloud infrastructure.
            </h1>

            <p className="hero-sub">
              I’m <strong>{SITE_CONFIG.fullName}</strong>. I design multi-cloud Kubernetes platforms,
              predictive autoscaling gates, real-time cloud security posture loops, and upstream Go
              fixes across the CNCF ecosystem — where failover, compliance, and scale are proved in
              CI before production ever feels them.
            </p>

            <div className="hero-cta-row">
              <a href="#systems" className="btn-primary">
                <span>Explore Systems</span>
                <ArrowDownRight size={17} />
              </a>
              <a href="#lab" className="btn-secondary">
                <span>Launch Runbook Lab</span>
              </a>
              <Link href="/contact" className="btn-secondary">
                <span>Get in Touch</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <CloudMesh3D />
        </div>

        <div className="slo-strip" aria-label="Verified engineering benchmarks">
          {HERO_SLOS.map((slo) => (
            <div key={slo.label} className="slo-card">
              <div className="slo-val font-mono">{slo.value}</div>
              <div className="slo-label">{slo.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
