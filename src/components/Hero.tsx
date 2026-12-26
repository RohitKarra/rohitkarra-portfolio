import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_SLOS, SITE_CONFIG } from '@/data/portfolio';

export function Hero() {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-eyebrow font-mono">
          <span className="status-dot" aria-hidden="true" />
          <span>{SITE_CONFIG.fullName} · DevOps, SRE &amp; Cloud Platform</span>
        </div>

        <h1 className="hero-title">
          Engineering resilient multi-cloud platforms and automated reliability systems.
        </h1>

        <p className="hero-subtitle">
          I architect AWS EKS and GCP GKE infrastructure, predictive KEDA autoscaling gates,
          real-time cloud security posture remediation, and upstream Go fixes across the CNCF
          ecosystem—proving failover and compliance in CI before production feels them.
        </p>

        <div className="hero-meta-strip font-mono">
          <span className="hero-meta-item">Multi-Cloud · AWS EKS &amp; GCP GKE</span>
          <span aria-hidden="true">/</span>
          <span className="hero-meta-item">GitOps · Terraform · OPA/Rego</span>
          <span aria-hidden="true">/</span>
          <span className="hero-meta-item">Go · Python · OpenTelemetry</span>
        </div>

        <div className="hero-cta-row">
          <a href="#systems" className="btn-solid">
            <span>View Systems</span>
            <ArrowDown size={15} />
          </a>
          <Link href="/contact" className="btn-outline">
            <span>Get in Touch</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="metrics-bar" aria-label="Verified engineering benchmarks">
          {HERO_SLOS.map((slo) => (
            <div key={slo.label} className="metric-cell">
              <div className="metric-value font-mono">{slo.value}</div>
              <div className="metric-label">{slo.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
