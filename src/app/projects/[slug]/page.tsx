import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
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
      <article className="adr-article">
        <div className="container">
          <div style={{ marginBottom: 24 }}>
            <Link href="/#systems" className="link-subtle font-mono" style={{ fontSize: '0.78rem' }}>
              <ArrowLeft size={14} />
              <span>Back to systems</span>
            </Link>
          </div>

          <div className="adr-meta font-mono">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                {project.adrCode}
              </span>
              <span>/</span>
              <span>{project.domain}</span>
              <span>/</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--accent)' }}>
                <span className="status-dot" aria-hidden="true" />
                Verified in CI
              </span>
            </div>

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-subtle"
                style={{ fontSize: '0.78rem' }}
              >
                <span>github.com/RohitKarra/{project.repoName}</span>
                <ArrowUpRight size={13} className="arrow-nudge" />
              </a>
            )}
          </div>

          <header style={{ maxWidth: 760, marginBottom: 36 }}>
            <h1
              style={{
                fontSize: 'clamp(1.85rem, 3.6vw, 2.65rem)',
                fontWeight: 600,
                letterSpacing: '-0.035em',
                lineHeight: 1.12,
                color: 'var(--text-primary)',
                marginBottom: 14,
              }}
            >
              {project.title}
            </h1>
            <p
              style={{
                fontSize: '1.02rem',
                lineHeight: 1.65,
                color: 'var(--text-secondary)',
                marginBottom: 20,
              }}
            >
              {project.heroDescription}
            </p>
            <div className="tech-pills">
              {project.tags.map((t) => (
                <span key={t} className="tech-pill font-mono">
                  {t}
                </span>
              ))}
            </div>
          </header>

          <section
            className="metrics-bar"
            style={{ marginBottom: 48 }}
            aria-label="Key metrics"
          >
            {project.highlights.map((kpi) => (
              <div key={kpi.label} className="metric-cell">
                <div className="metric-value font-mono">{kpi.value}</div>
                <div className="metric-label">{kpi.label}</div>
              </div>
            ))}
          </section>

          {project.drill && (
            <section style={{ marginBottom: 48 }}>
              <div className="section-index font-mono" style={{ marginBottom: 12 }}>
                INTERACTIVE SYSTEM DRILL
              </div>
              <DrillExplorer drill={project.drill} />
            </section>
          )}

          {project.isOpenSource && (
            <section style={{ marginBottom: 48 }}>
              <div className="section-index font-mono" style={{ marginBottom: 12 }}>
                UPSTREAM PULL REQUESTS
              </div>
              <OpenSourceExplorer />
            </section>
          )}

          {project.benchmarks && (
            <section style={{ marginBottom: 48 }}>
              <div className="section-index font-mono" style={{ marginBottom: 6 }}>
                BENCHMARKS &amp; VERIFICATION
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', marginBottom: 14 }}>
                {project.benchmarks.caption}
              </p>
              <div className="surface-panel" style={{ overflowX: 'auto' }}>
                <table className="bench-table">
                  <thead>
                    <tr>
                      {project.benchmarks.columns.map((col) => (
                        <th key={col} className="font-mono">
                          {col}
                        </th>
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
                              style={{ color: 'var(--accent)', fontWeight: 500 }}
                            >
                              {row.value}
                            </td>
                          </>
                        ) : (
                          <>
                            <td
                              className="font-mono"
                              style={{ color: 'var(--text-primary)', fontWeight: 500 }}
                            >
                              {row.value}
                            </td>
                            <td className="font-mono" style={{ color: 'var(--text-muted)' }}>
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

          <section className="row-list" style={{ marginBottom: 44 }}>
            {project.sections.map((sec, i) => (
              <div key={sec.heading} className="timeline-row">
                <div className="row-meta-col font-mono">
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    0{i + 1} / NOTES
                  </span>
                </div>
                <div>
                  <h2
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 600,
                      letterSpacing: '-0.02em',
                      color: 'var(--text-primary)',
                      marginBottom: 10,
                    }}
                  >
                    {sec.heading}
                  </h2>
                  {sec.body.map((p, idxP) => (
                    <p
                      key={idxP}
                      style={{
                        fontSize: '0.94rem',
                        lineHeight: 1.7,
                        color: 'var(--text-secondary)',
                        marginBottom: idxP < sec.body.length - 1 ? 12 : 0,
                      }}
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 16,
              paddingTop: 12,
            }}
          >
            <div>
              <div className="font-mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                NEXT · {nextProject.adrCode}
              </div>
              <div style={{ fontSize: '1.08rem', fontWeight: 600, marginTop: 2 }}>
                {nextProject.title}
              </div>
            </div>
            <Link href={`/projects/${nextProject.slug}`} className="btn-outline">
              <span>Read Next</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}
