'use client';

import { useEffect, useRef, useState } from 'react';
import type { ProjectItem } from '@/data/portfolio';
import { Divider } from './Divider';
import { ChamferButton } from './ChamferButton';
import { DevicePreview3D } from './DevicePreview3D';

interface ProjectSummaryProps {
  project: ProjectItem;
  id: string;
}

export function ProjectSummary({ project, id }: ProjectSummaryProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const detailsBlock = (
    <div className="project-details">
      <div className="project-index-row" aria-hidden="true">
        <Divider visible={visible} />
        <span className="project-index-num font-mono">{project.index}</span>
      </div>
      <h2 id={`${id}-title`} className="project-title">
        {project.title}
      </h2>
      <p className="project-desc">{project.summary}</p>
      <div className="project-actions">
        <ChamferButton href={`/projects/${project.slug}`} icon="arrow">
          View project
        </ChamferButton>
        {project.repoUrl && (
          <ChamferButton href={project.repoUrl} external secondary icon="external">
            GitHub
          </ChamferButton>
        )}
      </div>
    </div>
  );

  const previewBlock = (
    <div className="project-preview-col">
      <span className="backdrop-glyph font-mono" aria-hidden="true">
        {project.index} // {project.shortTitle.toUpperCase()}
      </span>
      <DevicePreview3D
        device={project.device}
        screenTheme={project.screenTheme}
        title={project.title}
      />
      <span className="drag-hint" aria-hidden="true">
        Drag to rotate
      </span>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id={id}
      className="project-summary"
      data-alternate={project.alternate ? 'true' : 'false'}
      data-visible={visible ? 'true' : 'false'}
      aria-labelledby={`${id}-title`}
    >
      <div className="project-summary-content">
        {project.alternate ? (
          <>
            {previewBlock}
            {detailsBlock}
          </>
        ) : (
          <>
            {detailsBlock}
            {previewBlock}
          </>
        )}
      </div>
    </section>
  );
}
