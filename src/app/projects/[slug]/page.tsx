import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, getProjectBySlug, SITE_CONFIG } from '@/data/portfolio';
import { DrillExplorer } from '@/components/DrillExplorer';
import { OpenSourceExplorer } from '@/components/OpenSourceExplorer';
import { Footer } from '@/components/Footer';
import { GlyphScramble } from '@/components/GlyphScramble';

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
      <article className="case-shell">
        <div className="container">
          <div style={{ marginBottom: 28 }}>
            <Link
              href="/#work"
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.78rem',
                color: 'var(--ink-secondary)',
              }}
            >
              <ArrowLeft size={14} />
              <span>BACK TO WORK</span>
            </Link>
          </div>

          <header style={{ maxWidth: 840, marginBottom: 40 }}>
            <div className="section-label font-mono">
              {project.adrCode} · {project.domain.toUpperCase()}
            </div>
            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.1rem, 4.8vw, 3.6rem)',
                fontWeight: 700,
                lineHeight: 1.04,
                letterSpacing: '-0.035em',
                marginBottom: 18,
              }}
            >
              <GlyphScramble text={project.title} delay={80} duration={860} triggerOnView={false} />
            </h1>
            <p
              style={{
                fontSize: '1.1rem',
                lineHeight: 1.65,
                color: 'var(--ink-secondary)',
                marginBottom: 24,
              }}
            >
              {project.heroDescription}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>Explore Repository</span>
                  <ArrowUpRight size={16} />
                </a>
              )}
              <div className="tag-row" style={{ marginBottom: 0 }}>
                {project.tags.map((t) => (
                  <span key={t} className="tag-item font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </header>

          <section
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: 14,
              marginBottom: 48,
            }}
            aria-label="Key benchmarks"
          >
            {project.highlights.map((kpi) => (
              <div key={kpi.label} className="showcase-plate" style={{ padding: '20px 22px' }}>
                <div
                  className="font-display"
                  style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--cobalt)' }}
                >
                  {kpi.value}
                </div>
                <div className="font-mono" style={{ fontSize: '0.73rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                  {kpi.label.toUpperCase()}
                </div>
              </div>
            ))}
          </section>

          {project.drill && (
            <section style={{ marginBottom: 48 }}>
              <div className="section-label font-mono" style={{ marginBottom: 14 }}>
                INTERACTIVE ARCHITECTURE DRILL
              </div>
              <DrillExplorer drill={project.drill} />
            </section>
          )}

          {project.isOpenSource && (
            <section style={{ marginBottom: 48 }}>
              <div className="section-label font-mono" style={{ marginBottom: 14 }}>
                UPSTREAM PULL REQUESTS
              </div>
              <OpenSourceExplorer />
            </section>
          )}

          {project.benchmarks && (
            <section style={{ marginBottom: 48 }}>
              <div className="showcase-plate" style={{ overflowX: 'auto' }}>
                <div className="section-label font-mono">BENCHMARKS &amp; VERIFICATION</div>
                <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem', marginBottom: 20 }}>
                  {project.benchmarks.caption}
                </p>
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
                        <td style={{ fontWeight: 500 }}>{row.metric}</td>
                        {row.baseline !== undefined ? (
                          <>
                            <td className="font-mono" style={{ color: 'var(--ink-muted)' }}>
                              {row.baseline}
                            </td>
                            <td
                              className="font-mono"
                              style={{ color: 'var(--cobalt)', fontWeight: 600 }}
                            >
                              {row.value}
                            </td>
                          </>
                        ) : (
                          <>
                            <td
                              className="font-mono"
                              style={{ color: 'var(--cobalt)', fontWeight: 600 }}
                            >
                              {row.value}
                            </td>
                            <td className="font-mono" style={{ color: 'var(--ink-secondary)' }}>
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

          <section style={{ display: 'grid', gap: 20, marginBottom: 56 }}>
            {project.sections.map((sec) => (
              <div key={sec.heading} className="showcase-plate">
                <h2
                  className="font-display"
                  style={{ fontSize: '1.45rem', fontWeight: 700, marginBottom: 12 }}
                >
                  {sec.heading}
                </h2>
                {sec.body.map((p, idxP) => (
                  <p
                    key={idxP}
                    style={{
                      fontSize: '0.98rem',
                      lineHeight: 1.72,
                      color: 'var(--ink-secondary)',
                      marginBottom: idxP < sec.body.length - 1 ? 14 : 0,
                    }}
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </section>

          <div
            className="showcase-plate"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div>
              <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--cobalt)' }}>
                NEXT CASE STUDY · {nextProject.adrCode}
              </div>
              <div className="font-display" style={{ fontSize: '1.4rem', fontWeight: 700, marginTop: 4 }}>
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
