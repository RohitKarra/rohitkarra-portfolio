import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { PROJECTS, getProjectBySlug, SITE_CONFIG } from '@/data/portfolio';
import { DrillExplorer } from '@/components/DrillExplorer';
import { OpenSourceExplorer } from '@/components/OpenSourceExplorer';
import { Footer } from '@/components/Footer';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: SITE_CONFIG.title };
  return {
    title: `${project.adrCode}: ${project.title} — ${SITE_CONFIG.name}`,
    description: project.heroDescription,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <>
      <article className="adr-shell">
        <div className="container">
          <div style={{ marginBottom: 20 }}>
            <Link
              href="/#systems"
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.82rem',
                color: 'var(--text-secondary)',
              }}
            >
              <ArrowLeft size={15} />
              BACK TO SYSTEMS
            </Link>
          </div>

          <div className="adr-meta-bar font-mono">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
              <span style={{ color: 'var(--amber)', fontWeight: 700 }}>{project.adrCode}</span>
              <span style={{ color: 'var(--text-muted)' }}>//</span>
              <span>{project.domain.toUpperCase()}</span>
              <span
                style={{
                  padding: '2px 9px',
                  borderRadius: 999,
                  background: 'var(--emerald-soft)',
                  border: '1px solid var(--emerald-border)',
                  color: 'var(--emerald)',
                  fontSize: '0.72rem',
                }}
              >
                VERIFIED IN CI
              </span>
            </div>

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  color: 'var(--text-primary)',
                }}
              >
                <span>github.com/RohitKarra/{project.repoName}</span>
                <ExternalLink size={14} />
              </a>
            )}
          </div>

          <header style={{ maxWidth: 840, marginBottom: 32 }}>
            <h1
              style={{
                fontSize: 'clamp(2.1rem, 4.2vw, 3.4rem)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.08,
                marginBottom: 16,
              }}
            >
              {project.title}
            </h1>
            <p
              style={{
                fontSize: '1.12rem',
                lineHeight: 1.65,
                color: 'var(--text-secondary)',
                marginBottom: 20,
              }}
            >
              {project.heroDescription}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {project.tags.map((t) => (
                <span key={t} className="tag-chip font-mono">
                  {t}
                </span>
              ))}
            </div>
          </header>

          <section className="slo-strip" style={{ marginTop: 0, marginBottom: 40 }} aria-label="Key metrics">
            {project.highlights.map((kpi) => (
              <div key={kpi.label} className="slo-card">
                <div className="slo-val font-mono" style={{ color: 'var(--amber)' }}>
                  {kpi.value}
                </div>
                <div className="slo-label">{kpi.label}</div>
              </div>
            ))}
          </section>

          {project.drill && (
            <section style={{ marginBottom: 44 }}>
              <div className="eyebrow font-mono">INTERACTIVE SYSTEM DRILL</div>
              <DrillExplorer drill={project.drill} />
            </section>
          )}

          {project.isOpenSource && (
            <section style={{ marginBottom: 44 }}>
              <div className="eyebrow font-mono">UPSTREAM PULL REQUESTS</div>
              <OpenSourceExplorer />
            </section>
          )}

          {project.benchmarks && (
            <section style={{ marginBottom: 44 }}>
              <div className="pillar-card" style={{ overflowX: 'auto' }}>
                <div className="eyebrow font-mono" style={{ marginBottom: 8 }}>
                  BENCHMARKS &amp; VERIFICATION
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 20 }}>
                  {project.benchmarks.caption}
                </p>
                <table className="bench-table">
                  <thead>
                    <tr>
                      {project.benchmarks.columns.map((col) => (
                        <th key={col}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {project.benchmarks.rows.map((row) => (
                      <tr key={row.metric}>
                        <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                          {row.metric}
                        </td>
                        {row.baseline !== undefined ? (
                          <>
                            <td className="font-mono" style={{ color: 'var(--text-muted)' }}>
                              {row.baseline}
                            </td>
                            <td
                              className="font-mono"
                              style={{ color: 'var(--emerald)', fontWeight: 600 }}
                            >
                              {row.value}
                            </td>
                          </>
                        ) : (
                          <>
                            <td className="font-mono" style={{ color: 'var(--amber)', fontWeight: 600 }}>
                              {row.value}
                            </td>
                            <td className="font-mono" style={{ color: 'var(--text-secondary)' }}>
                              {row.target}
                            </td>
                          </>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <section style={{ display: 'grid', gap: 20, marginBottom: 48 }}>
            {project.sections.map((sec) => (
              <div key={sec.heading} className="pillar-card">
                <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: 12 }}>
                  {sec.heading}
                </h2>
                {sec.body.map((p, i) => (
                  <p
                    key={i}
                    style={{
                      fontSize: '0.98rem',
                      lineHeight: 1.7,
                      color: 'var(--text-secondary)',
                      marginBottom: i < sec.body.length - 1 ? 14 : 0,
                    }}
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </section>

          <div
            className="pillar-card"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div>
              <div className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--amber)' }}>
                NEXT ARCHITECTURE · {nextProject.adrCode}
              </div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, marginTop: 4 }}>
                {nextProject.title}
              </div>
            </div>
            <Link href={`/projects/${nextProject.slug}`} className="btn-primary">
              <span>Inspect Next</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}
