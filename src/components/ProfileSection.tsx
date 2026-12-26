'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Divider } from './Divider';
import { DecoderText } from './DecoderText';
import { ChamferButton } from './ChamferButton';
import { LanyardBadge3D } from './LanyardBadge3D';

export function ProfileSection() {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="details"
      className="profile-section"
      aria-labelledby="details-title"
    >
      <div className="profile-content">
        <div>
          <div className="profile-tag" aria-hidden="true">
            <Divider visible={visible} />
            <span className="profile-tag-text">About me</span>
          </div>

          <h3 id="details-title" className="profile-title">
            <DecoderText text="Hi there" start={visible} delay={150} />
          </h3>

          <p className="profile-body">
            I’m Rohith Reddy Karra, a DevOps, SRE, and Cloud Platform Engineer focused on building
            resilient multi-cloud platforms where reliability and security are engineered into the
            delivery path. I design{' '}
            <Link href="/projects/multicloud-gitops" className="inline-link">
              GitOps failover architectures
            </Link>
            , predictive autoscaling benchmarks, real-time cloud drift remediation, and zero-trust
            perimeter pipelines.
          </p>

          <p className="profile-body">
            My approach is pragmatic: measure before scaling, codify every guardrail, and prove
            recovery under chaos before production ever needs it. Outside day-to-day platform work, I
            contribute upstream fixes to{' '}
            <Link href="/projects/open-source" className="inline-link">
              CNCF &amp; cloud-native open source
            </Link>{' '}
            including Argo Rollouts, Crossplane, Flux CD, OpenTelemetry, and OPA Gatekeeper. Always
            happy to connect on SRE, platform, or DevSecOps challenges.
          </p>

          <ChamferButton href="/contact" secondary icon="send">
            Send me a message
          </ChamferButton>
        </div>

        <LanyardBadge3D />
      </div>
    </section>
  );
}
