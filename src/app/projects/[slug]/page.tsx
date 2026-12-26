import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { PROJECTS, getProjectBySlug, SITE_CONFIG } from '@/data/portfolio';
import { ChamferButton } from '@/components/ChamferButton';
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
    title: `Projects | ${project.title} — ${SITE_CONFIG.name}`,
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

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <>
      <article className="case-study">
        <header className="case-header">
          <div style={{ marginBottom: 24 }}>
            <Link
              href="/#project-1"
              className="inline-link"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.92rem' }}
            >
              <ArrowLeft size={16} />
              Back to projects
            </Link>
          </div>

          <div className="case-header-grid">
            <div>
              <h1 className="case-title">{project.title}</h1>
              <p className="case-lead">{project.heroDescription}</p>
              {project.repoUrl && (
                <ChamferButton href={project.repoUrl} external icon="external">
                  Explore on GitHub
                </ChamferButton>
              )}
            </div>

            <ul className="case-meta-list" aria-label="Technologies used">
              {project.tags.map((tag) => (
                <li key={tag} className="case-meta-item font-mono">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </header>

        <section className="case-kpi-strip" aria-label="Key metrics">
          {project.highlights.map((kpi) => (
            <div key={kpi.label} className="case-kpi-card">
              <div className="case-kpi-value font-mono">{kpi.value}</div>
              <div className="case-kpi-label">{kpi.label}</div>
            </div>
          ))}
        </section>

        {project.drill && (
          <section className="case-section">
            <DrillExplorer drill={project.drill} />
          </section>
        )}

        {project.isOpenSource && (
          <section className="case-section">
            <OpenSourceExplorer />
          </section>
        )}

        {project.benchmarks && (
          <section className="case-section" data-light="true">
            <div className="bench-table-wrap">
              <h2 className="case-section-heading" style={{ marginBottom: 8 }}>
                Benchmarks &amp; Verification
              </h2>
              <p style={{ color: 'var(--textLight)', marginBottom: 24, fontSize: '0.94rem' }}>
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
                      <td>{row.metric}</td>
                      {row.baseline !== undefined ? (
                        <>
                          <td className="font-mono" style={{ color: 'var(--textLight)' }}>
                            {row.baseline}
                          </td>
                          <td className="font-mono" style={{ color: 'var(--primary)', fontWeight: 600 }}>
                            {row.value}
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="font-mono" style={{ color: 'var(--primary)' }}>
                            {row.value}
                          </td>
                          <td className="font-mono">{row.target}</td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {project.sections.map((sec) => (
          <section
            key={sec.heading}
            className="case-section"
            data-light={sec.light ? 'true' : undefined}
          >
            <div className="case-text-col">
              <h2 className="case-section-heading">{sec.heading}</h2>
              {sec.body.map((paragraph, idx) => (
                <p key={idx} className="case-section-p">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}

        <section className="case-section" data-light="true">
          <div
            className="case-text-col"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <div>
              <div className="font-mono" style={{ fontSize: '0.82rem', color: 'var(--primary)', marginBottom: 6 }}>
                NEXT PROJECT · {nextProject.index}
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--textTitle)' }}>
                {nextProject.title}
              </div>
            </div>
            <ChamferButton href={`/projects/${nextProject.slug}`} icon="arrow">
              Continue
            </ChamferButton>
          </div>
        </section>
      </article>
      <Footer />
    </>
  );
}
