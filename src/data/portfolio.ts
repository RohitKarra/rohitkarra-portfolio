export interface BenchmarkRow {
  metric: string;
  baseline?: string;
  value: string;
  target?: string;
}

export interface DrillStep {
  label: string;
  title: string;
  description: string;
  checks: { text: string; status: 'pass' | 'warn' | 'fail' | 'info' }[];
  tierStatuses: ('standby' | 'running' | 'healthy' | 'degraded' | 'blocked')[];
  activeNodes: string[];
  failedNodes?: string[];
  flowPath?: [string, string][];
  verdict?: string;
}

export interface DrillScenario {
  id: string;
  label: string;
  steps: DrillStep[];
}

export interface DrillConfig {
  ariaLabel: string;
  tiers: string[];
  nodes: { id: string; label: string; x: number; y: number }[];
  edges: [string, string][];
  scenarios: DrillScenario[];
  note: string;
}

export interface ProjectSection {
  heading: string;
  body: string[];
}

export interface ProjectItem {
  adrCode: string;
  slug: string;
  domain: 'Resiliency & GitOps' | 'Autoscaling' | 'Security & CSPM' | 'Open Source';
  featured?: boolean;
  title: string;
  shortTitle: string;
  summary: string;
  heroDescription: string;
  repoUrl?: string;
  repoName?: string;
  tags: string[];
  blueprintKind: 'multicloud' | 'surge' | 'cspm' | 'quarantine' | 'opensource';
  headlineMetric: { value: string; label: string };
  highlights: { label: string; value: string }[];
  benchmarks?: {
    caption: string;
    columns: string[];
    rows: BenchmarkRow[];
  };
  drill?: DrillConfig;
  sections: ProjectSection[];
  isOpenSource?: boolean;
}

export interface OpenSourcePR {
  repo: string;
  org: string;
  category: 'GitOps' | 'Observability' | 'Policy & Security' | 'Control Plane';
  number: number;
  title: string;
  url: string;
  date: string;
  summary: string;
}

export interface RunbookSample {
  id: string;
  name: string;
  command: string;
  projectSlug: string;
  subtitle: string;
  lines: { prefix: string; text: string; tone?: 'ok' | 'amber' | 'err' | 'muted' }[];
  resultBadge: string;
}

export interface CapabilityPillar {
  code: string;
  title: string;
  description: string;
  tools: string[];
}

export const SITE_CONFIG = {
  name: 'Rohith Karra',
  fullName: 'Rohith Reddy Karra',
  role: 'DevOps · SRE · Cloud Platform Engineer',
  title: 'Rohith Reddy Karra — Cloud Platform, SRE & DevSecOps Engineer',
  description:
    'Portfolio of Rohith Reddy Karra — DevOps, Site Reliability, and Cloud Platform Engineer building multi-cloud Kubernetes resilience, predictive KEDA autoscaling, automated cloud security posture, and upstream CNCF infrastructure.',
  email: 'rohitreddy637@gmail.com',
  github: 'https://github.com/RohitKarra',
  githubHandle: 'RohitKarra',
  linkedin: 'https://www.linkedin.com/in/rohith-reddy-karra-544450173/',
  avatarUrl: 'https://avatars.githubusercontent.com/u/93807025?v=4',
};

export const HERO_SLOS = [
  { value: '607.5 ms', label: 'Multi-cloud failover p99 (0 lost writes)' },
  { value: '−98.6%', label: 'HTTP 504 surge timeout reduction' },
  { value: '2,596 / s', label: 'Perimeter threat scan throughput' },
  { value: '10 PRs', label: 'Upstream CNCF & IaC security fixes' },
];

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    code: '01 // PLATFORM & GITOPS',
    title: 'Multi-Cloud Kubernetes & IaC',
    description:
      'Modular AWS EKS and GCP GKE infrastructure reconciled from single-source GitOps pipelines with zero manual drift.',
    tools: ['Kubernetes', 'Terraform', 'AWS EKS', 'GCP GKE', 'Flux CD', 'Argo Rollouts', 'Crossplane', 'Helm'],
  },
  {
    code: '02 // RELIABILITY & SCALE',
    title: 'Predictive Autoscaling & Chaos Verification',
    description:
      'Shift-left concurrency testing, leading-signal KEDA scaling on queue depth, and automated CI release gates before production.',
    tools: ['KEDA', 'JMeter', 'AWS CDK (Py/TS)', 'Redis Geo-Repl', 'RabbitMQ', 'FastAPI', 'Chaos Scripts'],
  },
  {
    code: '03 // DEVSECOPS & POLICY',
    title: 'Cloud Posture, Admission & Perimeter Security',
    description:
      'Preventative OPA/Rego gates, Kubernetes validating webhooks, CIS v1.5 drift remediation PRs, and YARA/ClamAV upload quarantine.',
    tools: ['OPA / Rego', 'OPA Gatekeeper', 'Checkmarx KICS', 'YARA', 'ClamAV', 'HMAC-SHA256', 'Cosign'],
  },
  {
    code: '04 // OBSERVABILITY & CODE',
    title: 'Telemetry & Upstream Go/Python Systems',
    description:
      'OpenTelemetry collectors, Prometheus SLO burn-rate monitoring, and direct upstream bug fixes inside CNCF Go controllers.',
    tools: ['Go', 'Python', 'OpenTelemetry', 'Prometheus', 'Grafana', 'Pyrra SLOs', 'GitHub Actions', 'Linux'],
  },
];

export const RUNBOOK_LAB: RunbookSample[] = [
  {
    id: 'failover',
    name: 'chaos-failover.sh',
    subtitle: 'EKS → GKE sub-second Redis promotion',
    projectSlug: 'multicloud-gitops',
    command: 'bash scripts/failover-check.sh --trials 20 --writes 1000',
    lines: [
      { prefix: '[opa]', text: 'Evaluating policy/{labels,pdb,networkpolicy,security}.rego ... 21/21 PASS', tone: 'ok' },
      { prefix: '[flux]', text: 'Reconciliation parity verified: eks-us-east-1 == gke-us-central1 (0 drift)', tone: 'muted' },
      { prefix: '[probe]', text: 'Injected regional fault on eks.us-east-1 (3/3 probes failed -> quorum)', tone: 'amber' },
      { prefix: '[redis]', text: 'Promoted gke-redis-0 (SLAVEOF NO ONE) · offset parity 20,000/20,000 keys', tone: 'ok' },
      { prefix: '[glb]', text: 'Shifted L7 weights: AWS 0% / GCP 100% | mean=510.9ms p99=607.5ms (<1000ms SLO)', tone: 'ok' },
    ],
    resultBadge: 'SLO PASS · 99.999976% 30d availability',
  },
  {
    id: 'surge',
    name: 'quality-gate.py',
    subtitle: '0 → 100k user ramp KEDA release gate',
    projectSlug: 'kube-surge-gate',
    command: 'python scripts/quality-gate.py --ramp 100k --scaler keda-predictive',
    lines: [
      { prefix: '[jmeter]', text: 'Ramping 0 -> 100,000 concurrent users (peak 25,000 req/s) across distributed grid', tone: 'muted' },
      { prefix: '[keda]', text: 'Leading signal triggered at T+5s (checkout-jobs depth > 250) -> scaling 3 -> 54 pods', tone: 'amber' },
      { prefix: '[bench]', text: 'Reactive CPU baseline: 1,358,720 failed (13.72%) · 738,973 HTTP 504 timeouts', tone: 'err' },
      { prefix: '[bench]', text: 'Predictive KEDA run:      24,996 failed ( 0.25%) ·  10,622 HTTP 504 (-98.6%)', tone: 'ok' },
      { prefix: '[gate]', text: 'Error-free convergence: 45s vs 255s | compute headroom +6.4% -> RELEASE APPROVED', tone: 'ok' },
    ],
    resultBadge: 'GATE PASSED · −98.2% failed requests',
  },
  {
    id: 'cspm',
    name: 'cspm-sentinel',
    subtitle: 'CIS v1.5 drift audit + dry-run Terraform PR',
    projectSlug: 'cspm-drift-sentinel',
    command: 'curl -s -X POST localhost:8000/scan?provider=all && POST /remediate/fnd-8a41c2',
    lines: [
      { prefix: '[audit]', text: 'Interrogating AWS (boto3) + GCP (storage/iam) control planes against CIS v1.5', tone: 'muted' },
      { prefix: '[crit]', text: 'CSPM-STORAGE-04 fnd-8a41c2d09e11: public ACL detected on prod-ledger-bucket', tone: 'err' },
      { prefix: '[score]', text: 'Posture snapshot: AWS 64.29% | GCP 66.67% (8 deterministic findings indexed)', tone: 'amber' },
      { prefix: '[whook]', text: 'K8s /validate denied pod/debug-root:latest (privileged + mutable tag blocked)', tone: 'ok' },
      { prefix: '[heal]', text: 'Draft Terraform PR #41 synthesized (dry_run=true) -> awaiting human merge for Flux sync', tone: 'ok' },
    ],
    resultBadge: 'SELF-HEAL READY · Dry-run safe PR',
  },
  {
    id: 'quarantine',
    name: 'perimeter-scan',
    subtitle: 'YARA + ClamAV edge upload state machine',
    projectSlug: 'threat-quarantine',
    command: 'python -m src.local_runner scan tests/eicar_test_file.txt --verify-hmac',
    lines: [
      { prefix: '[stage]', text: 'Presigned upload landed in KMS staging bucket -> SQS fan-out (0ms user wait)', tone: 'muted' },
      { prefix: '[yara]', text: 'libyara matched rule: eicar_test_signature + suspicious_double_extension (0.09ms)', tone: 'err' },
      { prefix: '[state]', text: 'Transition STAGED -> SCANNING -> QUARANTINED | staging object purged atomically', tone: 'amber' },
      { prefix: '[siem]', text: 'Emitted structured SNS alert: event=file.quarantined sha256=275a021bbfb6...', tone: 'ok' },
      { prefix: '[clean]', text: 'Clean files promoted to internal S3 with HMAC-SHA256 tags (2,596 files/sec)', tone: 'ok' },
    ],
    resultBadge: 'ISOLATED · 100% EICAR detection',
  },
];

export const OPEN_SOURCE_PRS: OpenSourcePR[] = [
  {
    repo: 'argoproj/argo-rollouts',
    org: 'Argo Project',
    category: 'GitOps',
    number: 5340,
    title: 'fix(experiments): wait for terminating AnalysisRuns before completing Experiment',
    url: 'https://github.com/argoproj/argo-rollouts/pull/5340',
    date: 'Dec 2026',
    summary: 'Prevents premature Experiment completion while AnalysisRuns are still terminating during progressive delivery.',
  },
  {
    repo: 'crossplane/crossplane',
    org: 'Crossplane',
    category: 'Control Plane',
    number: 8210,
    title: 'fix(core): invert restrict-namespaced-events filter predicate',
    url: 'https://github.com/crossplane/crossplane/pull/8210',
    date: 'Dec 2026',
    summary: 'Fixes the core event-filtering predicate inversion for namespaced event restrictions across control planes.',
  },
  {
    repo: 'fluxcd/kustomize-controller',
    org: 'Flux CD',
    category: 'GitOps',
    number: 1831,
    title: 'fix: serialize post-build OpenAPI schema reads with SecureBuild',
    url: 'https://github.com/fluxcd/kustomize-controller/pull/1831',
    date: 'Dec 2026',
    summary: 'Eliminates concurrent OpenAPI schema read races inside Kustomize post-build reconciliations.',
  },
  {
    repo: 'open-telemetry/opentelemetry-collector-contrib',
    org: 'OpenTelemetry',
    category: 'Observability',
    number: 54989,
    title: '[receiver/prometheusremotewrite] Fix duplicate scopes and metrics when target_info appears between series',
    url: 'https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/54989',
    date: 'Dec 2026',
    summary: 'Resolves metric and scope duplication when target_info metadata interleaves between time series.',
  },
  {
    repo: 'open-policy-agent/gatekeeper',
    org: 'OPA Gatekeeper',
    category: 'Policy & Security',
    number: 4989,
    title: 'fix: migrate otel aws ec2 detector to v2 to remove aws-sdk-go v1',
    url: 'https://github.com/open-policy-agent/gatekeeper/pull/4989',
    date: 'Dec 2026',
    summary: 'Migrates the OpenTelemetry AWS EC2 detector to AWS SDK v2, eliminating deprecated v1 dependencies.',
  },
  {
    repo: 'akuity/kargo',
    org: 'Akuity Kargo',
    category: 'GitOps',
    number: 8486,
    title: 'fix(argocd): support matching Application sources by name',
    url: 'https://github.com/akuity/kargo/pull/8486',
    date: 'Dec 2026',
    summary: 'Adds multi-source Argo CD Application matching by source name for targeted stage promotions.',
  },
  {
    repo: 'prometheus-community/pyrra',
    org: 'Prometheus Community',
    category: 'Observability',
    number: 2093,
    title: 'feat: add --listen-addr flag to api, filesystem, and kubernetes commands',
    url: 'https://github.com/prometheus-community/pyrra/pull/2093',
    date: 'Dec 2026',
    summary: 'Exposes configurable bind addresses across Pyrra SLO server subcommands for hardened deployments.',
  },
  {
    repo: 'Checkmarx/kics',
    org: 'Checkmarx KICS',
    category: 'Policy & Security',
    number: 8260,
    title: 'fix(cicd): recognize actions.lock in unpinned actions query',
    url: 'https://github.com/Checkmarx/kics/pull/8260',
    date: 'Dec 2026',
    summary: 'Teaches the Rego CI/CD scanner to recognize pinned GitHub Actions lockfiles.',
  },
  {
    repo: 'Checkmarx/kics',
    org: 'Checkmarx KICS',
    category: 'Policy & Security',
    number: 8259,
    title: 'fix(query): recognize --no-cache flag in pip_install_keeping_cached_packages',
    url: 'https://github.com/Checkmarx/kics/pull/8259',
    date: 'Dec 2026',
    summary: 'Fixes Dockerfile static-analysis false positives when pip is invoked with --no-cache.',
  },
  {
    repo: 'Checkmarx/kics',
    org: 'Checkmarx KICS',
    category: 'Policy & Security',
    number: 8256,
    title: 'fix(query): avoid false positive for api_gateway_deployment_without_access_log_setting in AWS provider v6',
    url: 'https://github.com/Checkmarx/kics/pull/8256',
    date: 'Dec 2026',
    summary: 'Updates Terraform AWS provider v6 Rego checks to eliminate API Gateway access logging false positives.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    adrCode: 'ADR-001',
    slug: 'multicloud-gitops',
    domain: 'Resiliency & GitOps',
    featured: true,
    title: 'Multi-Cloud GitOps Resiliency Blueprint',
    shortTitle: 'Multi-Cloud GitOps',
    summary:
      'Active-standby stateful Kubernetes across AWS EKS and GCP GKE reconciled by Flux CD, gated by 21 OPA/Rego policies, with geo-replicated Redis failover hitting 607.5ms p99 and zero lost writes.',
    heroDescription:
      'A production-shaped blueprint for running stateful distributed workloads across AWS EKS and GCP GKE without vendor lock-in or slow DNS TTL failover — reconciled from one Git repository and verified via deterministic chaos trials.',
    repoUrl: 'https://github.com/RohitKarra/k8s-multicloud-gitops-resiliency-blueprint',
    repoName: 'k8s-multicloud-gitops-resiliency-blueprint',
    tags: ['AWS EKS & GCP GKE', 'Terraform', 'Flux CD', 'OPA / Rego', 'Chaos Verification'],
    blueprintKind: 'multicloud',
    headlineMetric: { value: '607.5 ms p99', label: 'Cross-cloud failover' },
    highlights: [
      { label: 'Failover p99', value: '607.5 ms' },
      { label: 'Availability (30d)', value: '99.999976%' },
      { label: 'Lost Writes', value: '0 / 20,000' },
      { label: 'OPA Policy Tests', value: '21 / 21' },
    ],
    benchmarks: {
      caption: '20 deterministic chaos trials × 1,000 writes (scripts/chaos-verify.py, seed base 42)',
      columns: ['Metric', 'Measured (Sim)', 'SLO Target'],
      rows: [
        { metric: 'Failover latency (min / mean)', value: '404 ms / 510.9 ms', target: '—' },
        { metric: 'Failover latency (p50 / p95)', value: '508.5 ms / 597.6 ms', target: '—' },
        { metric: 'Failover latency (p99)', value: '607.5 ms', target: '< 1,000 ms ✓' },
        { metric: 'Availability (30-day, 1 failover)', value: '0.99999976', target: '≥ 0.9999 ✓' },
        { metric: 'Lost writes / missing keys', value: '0 / 0', target: '0 ✓' },
      ],
    },
    drill: {
      ariaLabel: 'Interactive multi-cloud EKS to GKE failover drill topology',
      tiers: ['OPA Policy Gate', 'Flux Reconcile', 'Health Probe', 'Redis Promote', 'Global L7 Shift'],
      nodes: [
        { id: 'users', label: 'Global Users', x: 50, y: 12 },
        { id: 'glb', label: 'Global L7 LB', x: 50, y: 34 },
        { id: 'git', label: 'Git + OPA (21 tests)', x: 50, y: 86 },
        { id: 'eks', label: 'AWS EKS · us-east-1', x: 20, y: 54 },
        { id: 'redisp', label: 'Redis Primary', x: 20, y: 76 },
        { id: 'gke', label: 'GCP GKE · us-central1', x: 80, y: 54 },
        { id: 'redisr', label: 'Redis Replica (~25ms)', x: 80, y: 76 },
      ],
      edges: [
        ['users', 'glb'],
        ['glb', 'eks'],
        ['glb', 'gke'],
        ['eks', 'redisp'],
        ['gke', 'redisr'],
        ['redisp', 'redisr'],
        ['git', 'eks'],
        ['git', 'gke'],
      ],
      scenarios: [
        {
          id: 'failover',
          label: 'Sub-second cloud failover',
          steps: [
            {
              label: 'Steady state',
              title: 'AWS EKS serving 100% of traffic, GKE warm via Flux',
              description: 'Both clusters reconcile identically from Git. Redis asynchronously replicates across clouds at ~25ms lag while health probes poll every 5 seconds.',
              checks: [
                { text: 'Flux Kustomization ready on EKS + GKE', status: 'pass' },
                { text: 'OPA/Rego 21/21 policies passing (PDB, NetPol, non-root)', status: 'pass' },
                { text: 'Redis replication lag: 24 ms (0 dropped frames)', status: 'pass' },
              ],
              tierStatuses: ['healthy', 'healthy', 'healthy', 'standby', 'standby'],
              activeNodes: ['users', 'glb', 'eks', 'redisp', 'redisr', 'git'],
              flowPath: [['users', 'glb'], ['glb', 'eks'], ['eks', 'redisp'], ['redisp', 'redisr']],
            },
            {
              label: 'Fault injected',
              title: 'AWS us-east-1 regional degradation detected',
              description: 'Primary EKS ingress stops answering probes. After 3 consecutive probe failures, the failover controller triggers immediately without waiting on DNS TTLs.',
              checks: [
                { text: 'Probe 1/3 timeout on eks.us-east-1', status: 'warn' },
                { text: 'Probe 2/3 connection refused', status: 'warn' },
                { text: 'Probe 3/3 failed — failover quorum reached', status: 'fail' },
              ],
              tierStatuses: ['healthy', 'healthy', 'degraded', 'running', 'standby'],
              activeNodes: ['users', 'glb', 'redisr', 'gke'],
              failedNodes: ['eks', 'redisp'],
              flowPath: [['users', 'glb']],
            },
            {
              label: 'Replica promotion',
              title: 'Geo-replicated Redis replica promoted in GCP GKE',
              description: 'The failover controller verifies replication offset parity, promotes the GKE StatefulSet to writable primary, and updates the failover ConfigMap.',
              checks: [
                { text: 'Replication offset verified: 1,000 / 1,000 writes intact', status: 'pass' },
                { text: 'SLAVEOF NO ONE executed on gke-redis-0', status: 'pass' },
                { text: 'Write fence applied to degraded primary', status: 'info' },
              ],
              tierStatuses: ['healthy', 'healthy', 'healthy', 'healthy', 'running'],
              activeNodes: ['glb', 'gke', 'redisr', 'git'],
              failedNodes: ['eks', 'redisp'],
              flowPath: [['gke', 'redisr']],
            },
            {
              label: 'Traffic shifted',
              title: 'Global L7 shifts 100% traffic to GCP GKE in 607.5 ms p99',
              description: 'All user requests route cleanly to GKE with zero lost writes and zero manual DNS intervention. Availability across the 30-day window remains 99.999976%.',
              checks: [
                { text: 'Global L7 backend weights: EKS 0% / GKE 100%', status: 'pass' },
                { text: 'Failover duration: 510.9 ms mean (607.5 ms p99 < 1s SLO)', status: 'pass' },
                { text: 'Post-failover verification: 0 missing keys across 20 trials', status: 'pass' },
              ],
              tierStatuses: ['healthy', 'healthy', 'healthy', 'healthy', 'healthy'],
              activeNodes: ['users', 'glb', 'gke', 'redisr', 'git'],
              failedNodes: ['eks', 'redisp'],
              flowPath: [['users', 'glb'], ['glb', 'gke'], ['gke', 'redisr']],
              verdict: 'PASS — Sub-second multi-cloud failover completed with zero data loss.',
            },
          ],
        },
        {
          id: 'opa-gate',
          label: 'OPA policy blocks bad manifest',
          steps: [
            {
              label: 'PR opened',
              title: 'Workload manifest submitted without PDB or NetworkPolicy',
              description: 'A developer adds a multi-replica Deployment targeting both EKS and GKE overlays, omitting a PodDisruptionBudget and setting runAsNonRoot: false.',
              checks: [
                { text: 'kustomize build apps/overlays/aws — rendered', status: 'info' },
                { text: 'kustomize build apps/overlays/gcp — rendered', status: 'info' },
              ],
              tierStatuses: ['running', 'standby', 'standby', 'standby', 'standby'],
              activeNodes: ['git'],
            },
            {
              label: 'Policy violation',
              title: 'OPA / Rego CI gate rejects merge before Flux sees it',
              description: 'Four policy suites evaluate every rendered resource. Both clusters stay clean and drift-free because non-compliant manifests never reach main.',
              checks: [
                { text: 'policy/pdb.rego: Deployment replicas > 1 missing matching PDB', status: 'fail' },
                { text: 'policy/security.rego: container must set runAsNonRoot=true', status: 'fail' },
                { text: 'policy/networkpolicy.rego: missing Ingress+Egress NetworkPolicy', status: 'fail' },
              ],
              tierStatuses: ['blocked', 'standby', 'standby', 'standby', 'standby'],
              activeNodes: ['eks', 'gke'],
              failedNodes: ['git'],
              verdict: 'BLOCKED — Non-compliant workload stopped in CI before multi-cloud drift could occur.',
            },
          ],
        },
      ],
      note: 'Interactive simulation modeled on scripts/chaos-verify.py and policy/*.rego from k8s-multicloud-gitops-resiliency-blueprint.',
    },
    sections: [
      {
        heading: 'Problem Space',
        body: [
          'Running a stateful service on a single cloud provider creates a single point of failure — and classic multi-cloud failover relying on DNS TTLs (30–300 seconds plus resolver caching) leaves users stranded during regional outages.',
          'Worse, two clusters managed manually drift apart within weeks: the standby cluster is almost never actually ready when an incident strikes.',
        ],
      },
      {
        heading: 'System Design & GitOps Parity',
        body: [
          'Modular Terraform stacks (vpc, eks, gke) provision a mixed Linux/Windows AWS EKS cluster alongside a VPC-native GCP GKE cluster with zero hardcoded credentials or account IDs.',
          'Flux CD reconciles both clusters from one Git repository using per-cloud Kustomize overlays. Every manifest is evaluated against 21 OPA/Rego policy tests enforcing standard labels, PodDisruptionBudgets, bidirectional NetworkPolicies, and non-root read-only containers.',
        ],
      },
      {
        heading: 'Verification & Chaos Testing',
        body: [
          'A geo-replicated Redis layer paired with a health-check-driven failover controller shifts traffic in under a second (607.5ms p99 across 20 deterministic trials of 1,000 writes each, with 0 lost writes).',
          'Everything can be verified locally with Docker Compose, kind multi-cluster topologies, and a full 28-test Python + Terraform + OPA CI pipeline.',
        ],
      },
    ],
  },
  {
    adrCode: 'ADR-002',
    slug: 'kube-surge-gate',
    domain: 'Autoscaling',
    title: 'Kube Surge Gate — Predictive KEDA Benchmark',
    shortTitle: 'Kube Surge Gate',
    summary:
      'Shift-left concurrency & predictive KEDA autoscaling suite (0 → 100k concurrent users) with JMeter, AWS CDK (Python/TS), and FastAPI — slashing failed requests by 98.2% and HTTP 504 timeouts by 98.6%.',
    heroDescription:
      'A shift-left concurrency and predictive-HPA benchmark suite that load-tests a Kubernetes microservice under a steep 100,000-user ramp and proves — with a blocking CI release gate — why leading queue-depth signals outperform reactive CPU autoscaling.',
    repoUrl: 'https://github.com/RohitKarra/kube-surge-gate',
    repoName: 'kube-surge-gate',
    tags: ['KEDA', 'JMeter', 'AWS CDK (Py/TS)', 'FastAPI', 'RabbitMQ'],
    blueprintKind: 'surge',
    headlineMetric: { value: '−98.6%', label: 'HTTP 504 timeouts' },
    highlights: [
      { label: 'Failed Requests', value: '−98.2%' },
      { label: 'HTTP 504 Timeouts', value: '−98.6%' },
      { label: 'Worst p95 Latency', value: '−74.4%' },
      { label: 'Recovery Window', value: '45s vs 255s' },
    ],
    benchmarks: {
      caption: '0 → 100,000 concurrent users (300s ramp, 180s hold, peak 25k req/s, 3–64 replicas, 45s pod startup)',
      columns: ['Metric', 'Reactive CPU HPA', 'Predictive KEDA HPA'],
      rows: [
        { metric: 'Failed requests', baseline: '1,358,720', value: '24,996 (−98.2%)' },
        { metric: 'Error rate', baseline: '13.72%', value: '0.25%' },
        { metric: 'HTTP 504 / timeouts', baseline: '738,973', value: '10,622 (−98.6%)' },
        { metric: 'Worst p95 latency', baseline: '26,889 ms', value: '6,889 ms (−74.4%)' },
        { metric: 'Time to error-free service', baseline: '255 s', value: '45 s (−82.4%)' },
        { metric: 'Replica-seconds (cost proxy)', baseline: '24,825', value: '26,410 (+6.4%)' },
      ],
    },
    drill: {
      ariaLabel: 'Interactive comparison of reactive CPU HPA versus predictive KEDA autoscaling under a 100k user surge',
      tiers: ['JMeter Ramp', 'FastAPI Ingress', 'RabbitMQ Depth', 'KEDA Scaler', 'CI Release Gate'],
      nodes: [
        { id: 'jmeter', label: '100k User Ramp', x: 14, y: 50 },
        { id: 'svc', label: 'FastAPI /checkout', x: 40, y: 50 },
        { id: 'queue', label: 'RabbitMQ Queue', x: 66, y: 26 },
        { id: 'prom', label: 'Prometheus + KEDA', x: 66, y: 74 },
        { id: 'gate', label: 'CI Quality Gate', x: 88, y: 50 },
      ],
      edges: [
        ['jmeter', 'svc'],
        ['svc', 'queue'],
        ['queue', 'prom'],
        ['prom', 'svc'],
        ['jmeter', 'gate'],
      ],
      scenarios: [
        {
          id: 'predictive',
          label: 'Predictive KEDA (leading signal)',
          steps: [
            {
              label: 'T + 5s · Ramp starts',
              title: 'Queue depth spikes immediately as demand crosses 1,500 req/s',
              description: 'KEDA polls Prometheus every 5 seconds on RabbitMQ queue depth and request rate — spotting the slope before CPU utilization even ticks up.',
              checks: [
                { text: 'RabbitMQ checkout-jobs depth: 310 (> 250 threshold)', status: 'warn' },
                { text: 'KEDA projects 60s ramp slope → orders 24 pods immediately', status: 'pass' },
              ],
              tierStatuses: ['running', 'healthy', 'running', 'running', 'standby'],
              activeNodes: ['jmeter', 'svc', 'queue', 'prom'],
              flowPath: [['jmeter', 'svc'], ['svc', 'queue'], ['queue', 'prom'], ['prom', 'svc']],
            },
            {
              label: 'T + 45s · Pods ready',
              title: 'Headroom arrives right as surge accelerates toward 25k req/s',
              description: 'Pods finish their 45s cold-start window while queues are still shallow, absorbing the surge with 20% proactive headroom.',
              checks: [
                { text: 'Ready replicas: 3 → 54 (scaling ahead of demand)', status: 'pass' },
                { text: 'Error rate drops to 0.25%; 504 timeouts down 98.6%', status: 'pass' },
              ],
              tierStatuses: ['healthy', 'healthy', 'healthy', 'healthy', 'running'],
              activeNodes: ['jmeter', 'svc', 'queue', 'prom', 'gate'],
              flowPath: [['jmeter', 'svc'], ['prom', 'svc'], ['jmeter', 'gate']],
            },
            {
              label: 'T + 600s · Gate evaluated',
              title: 'Blocking CI release gate passes with +6.4% compute trade-off',
              description: 'The release gate verifies error rate, latency, and timeout budgets. Paying ~6% more replica-seconds eliminated 98% of failed customer checkouts.',
              checks: [
                { text: 'Error rate: 0.25% ≤ 1.0% budget', status: 'pass' },
                { text: 'Time to error-free service: 45 s (vs 255 s reactive)', status: 'pass' },
                { text: 'Release gate status: APPROVED', status: 'pass' },
              ],
              tierStatuses: ['healthy', 'healthy', 'healthy', 'healthy', 'healthy'],
              activeNodes: ['jmeter', 'svc', 'queue', 'prom', 'gate'],
              flowPath: [['jmeter', 'gate']],
              verdict: 'PASS — Predictive queue-depth scaling absorbed the 100k-user surge.',
            },
          ],
        },
        {
          id: 'reactive',
          label: 'Reactive CPU HPA (baseline)',
          steps: [
            {
              label: 'T + 60s · Metric lag',
              title: 'CPU scrape averaging delays scale-up by 60–75 seconds',
              description: 'While metrics-server averages trailing CPU usage and default HPA caps scale-up at +100% per sync, requests pile up behind 3 saturated pods.',
              checks: [
                { text: 'metrics-server lag: 68 s behind live request rate', status: 'warn' },
                { text: 'Queue saturation: HTTP 504 gateway timeouts climbing', status: 'fail' },
              ],
              tierStatuses: ['running', 'degraded', 'degraded', 'degraded', 'standby'],
              activeNodes: ['jmeter', 'queue'],
              failedNodes: ['svc'],
              flowPath: [['jmeter', 'svc']],
            },
            {
              label: 'T + 255s · Cascading failure',
              title: '1.36M failed requests and 26.9s p95 latency block release',
              description: 'Client retries amplify the backlog until the deployment finally hits 64 replicas 255 seconds in. The shift-left CI quality gate fails the build.',
              checks: [
                { text: 'Failed requests: 1,358,720 (13.72% error rate > 1.0% limit)', status: 'fail' },
                { text: 'HTTP 504 timeouts: 738,973 (limit: 0)', status: 'fail' },
                { text: 'CI Quality Gate: RELEASE BLOCKED', status: 'fail' },
              ],
              tierStatuses: ['healthy', 'blocked', 'blocked', 'degraded', 'blocked'],
              activeNodes: ['jmeter'],
              failedNodes: ['svc', 'queue', 'gate'],
              verdict: 'BLOCKED — Reactive CPU HPA breached SLOs during the ramp window.',
            },
          ],
        },
      ],
      note: 'Benchmarks derived from scripts/benchmark_report.py and scripts/quality-gate.py in kube-surge-gate.',
    },
    sections: [
      {
        heading: 'Why Reactive CPU Scaling Fails Spikes',
        body: [
          'During flash traffic spikes, reactive CPU HPA fails in three compounding ways: 60–75s scrape averaging lag, +100% per-sync scale-up caps, and ~45s pod cold-start latency. By the time CPU screams, clients are already timing out and retrying into a saturated database pool.',
        ],
      },
      {
        heading: 'Leading Signals + Shift-Left Release Gates',
        body: [
          'kube-surge-gate pairs a FastAPI checkout service (backed by Redis and RabbitMQ) with a KEDA ScaledObject polling queue depth and request rate every 5 seconds. The full EKS + observability landing zone is codified in parity across both AWS CDK Python and AWS CDK TypeScript.',
          'A distributed Dockerized JMeter harness drives the 0 → 100k ramp in GitHub Actions and GitLab CI, feeding a blocking Python quality gate that rejects any deployment breaching error, p95 latency, or 504 timeout budgets.',
        ],
      },
      {
        heading: 'Transparent Cost vs Reliability Trade-Off',
        body: [
          'Steady-state median p95 is virtually identical between both strategies (183ms vs 194ms) — the real win happens during the violent ramp window, cutting error-free convergence from 255s to 45s at a modest +6.4% replica-second headroom cost.',
        ],
      },
    ],
  },
  {
    adrCode: 'ADR-003',
    slug: 'cspm-drift-sentinel',
    domain: 'Security & CSPM',
    title: 'CSPM Drift Sentinel — Real-Time Cloud Posture',
    shortTitle: 'CSPM Drift Sentinel',
    summary:
      'Multi-cloud CSPM across AWS & GCP with an async FastAPI CIS v1.5 auditor, Kubernetes Validating Admission Webhook, and dry-run-safe Terraform PR + GitOps remediation.',
    heroDescription:
      'Closes the cloud drift loop across three surfaces: continuous AWS/GCP CIS posture auditing, pre-admission Kubernetes workload blocking, and automated Terraform PR + Flux/Argo CD reconciliation.',
    repoUrl: 'https://github.com/RohitKarra/cspm-drift-sentinel',
    repoName: 'cspm-drift-sentinel',
    tags: ['FastAPI', 'K8s Webhook', 'CIS v1.5', 'AWS & GCP', 'GitOps Heal'],
    blueprintKind: 'cspm',
    headlineMetric: { value: 'AWS + GCP', label: 'Dry-run safe auto-PRs' },
    highlights: [
      { label: 'Control Planes', value: 'AWS + GCP' },
      { label: 'CIS Checks', value: '5 Core Rules' },
      { label: 'Finding IDs', value: 'Idempotent SHA' },
      { label: 'Remediation', value: 'Dry-Run Safe PR' },
    ],
    benchmarks: {
      caption: 'CIS Benchmark v1.5 style checks evaluated continuously by the FastAPI auditor',
      columns: ['Check ID', 'Policy Enforced', 'Severity'],
      rows: [
        { metric: 'CSPM-STORAGE-01', value: 'Bucket versioning enabled (S3 + GCS)', target: 'High' },
        { metric: 'CSPM-STORAGE-02', value: 'Default encryption uses customer-managed KMS key', target: 'High' },
        { metric: 'CSPM-STORAGE-03', value: 'KMS key rotation enabled on active CMKs', target: 'Medium' },
        { metric: 'CSPM-STORAGE-04', value: 'Public access blocked & no allUsers ACLs', target: 'Critical' },
        { metric: 'CSPM-IAM-01', value: 'Zero wildcard IAM actions (Action: * on Resource: *)', target: 'Critical' },
      ],
    },
    drill: {
      ariaLabel: 'Interactive cloud posture drift detection and automated Terraform PR remediation loop',
      tiers: ['Cloud Scan', 'CIS Evaluation', 'K8s Admission', 'Draft Fix PR', 'GitOps Sync'],
      nodes: [
        { id: 'cloud', label: 'AWS S3/IAM + GCP GCS', x: 18, y: 30 },
        { id: 'api', label: 'FastAPI Auditor', x: 50, y: 30 },
        { id: 'webhook', label: 'K8s Admission Webhook', x: 18, y: 74 },
        { id: 'rem', label: 'Remediation Engine', x: 50, y: 74 },
        { id: 'gitops', label: 'GitHub PR + Flux/Argo', x: 84, y: 52 },
      ],
      edges: [
        ['cloud', 'api'],
        ['api', 'rem'],
        ['rem', 'gitops'],
        ['webhook', 'api'],
        ['gitops', 'cloud'],
      ],
      scenarios: [
        {
          id: 'drift-heal',
          label: 'Public S3 drift → Self-healing PR',
          steps: [
            {
              label: 'Drift detected',
              title: 'Console change disables S3 public-access block',
              description: 'POST /scan interrogates AWS S3/IAM and GCP GCS/IAM control planes. Stable deterministic IDs (fnd-<sha12>) make every re-scan idempotent.',
              checks: [
                { text: 'CSPM-STORAGE-04 CRITICAL: public ACL detected on prod-ledger-bucket', status: 'fail' },
                { text: 'AWS compliance score drops to 64.29% (8 findings: 3 critical, 5 high)', status: 'warn' },
              ],
              tierStatuses: ['healthy', 'degraded', 'healthy', 'standby', 'standby'],
              activeNodes: ['cloud', 'api'],
              failedNodes: ['cloud'],
              flowPath: [['cloud', 'api']],
            },
            {
              label: 'PR synthesized',
              title: 'Remediation engine builds Terraform patch PR (dry-run default)',
              description: 'Instead of mutating cloud state blindly, POST /remediate/{id} generates a structured Terraform fix PR and queues a Flux/Argo CD sync once a human merges.',
              checks: [
                { text: 'Generated HCL patch: aws_s3_bucket_public_access_block = true', status: 'pass' },
                { text: 'Draft PR payload prepared (dry_run=true guardrails active)', status: 'info' },
              ],
              tierStatuses: ['healthy', 'healthy', 'healthy', 'healthy', 'running'],
              activeNodes: ['api', 'rem', 'gitops'],
              flowPath: [['api', 'rem'], ['rem', 'gitops']],
            },
            {
              label: 'State reconciled',
              title: 'Human approves PR → GitOps reconciles & finding auto-resolves',
              description: 'Flux/Argo CD applies the merged Terraform change; the next scan sees clean posture and automatically closes the finding while exporting Prometheus & OTel telemetry.',
              checks: [
                { text: 'GitOps sync succeeded — live state matches Git', status: 'pass' },
                { text: 'Finding fnd-8a41c2d09e11 auto-resolved on re-scan', status: 'pass' },
              ],
              tierStatuses: ['healthy', 'healthy', 'healthy', 'healthy', 'healthy'],
              activeNodes: ['cloud', 'api', 'rem', 'gitops', 'webhook'],
              flowPath: [['gitops', 'cloud'], ['cloud', 'api']],
              verdict: 'RECONCILED — Cloud drift closed cleanly through GitOps without shadow mutations.',
            },
          ],
        },
        {
          id: 'admission-block',
          label: 'K8s webhook blocks :latest root pod',
          steps: [
            {
              label: 'AdmissionReview',
              title: 'Pod manifest requests privileged root container with :latest tag',
              description: 'Before the Kubernetes scheduler ever places the pod, the Validating Admission Webhook intercepts the AdmissionReview payload at /validate.',
              checks: [
                { text: 'Image tag :latest violates immutable digest policy', status: 'fail' },
                { text: 'securityContext.privileged=true denied', status: 'fail' },
                { text: 'Missing CPU/memory resource limits', status: 'fail' },
              ],
              tierStatuses: ['healthy', 'healthy', 'blocked', 'standby', 'standby'],
              activeNodes: ['webhook', 'api'],
              failedNodes: ['webhook'],
              verdict: 'DENIED — Insecure workload blocked at Kubernetes admission boundary.',
            },
          ],
        },
      ],
      note: 'Modeled on the FastAPI auditor, webhook, and remediation endpoints in cspm-drift-sentinel.',
    },
    sections: [
      {
        heading: 'Closing the Cloud Drift Window',
        body: [
          'Cloud drift happens fast: someone opens an S3 bucket during debugging or attaches a wildcard IAM policy, and live infrastructure silently diverges from Terraform in Git. Traditional CSPM dashboards surface alerts hours later when the exposure window has already been exploited.',
        ],
      },
      {
        heading: 'Detect, Prevent, and Heal Safely',
        body: [
          'cspm-drift-sentinel runs mock-first with zero credentials for fast local testing, while supporting live AWS (boto3) and GCP (google-cloud-storage) auditing via CSPM_PROVIDER=aws|gcp|all.',
          'Findings carry deterministic SHA-12 identifiers so re-scans never duplicate alerts, re-open regressed drift, and auto-resolve once fixed. Every remediation defaults to dry-run and raises a reviewable Terraform draft PR rather than bypassing GitOps.',
        ],
      },
    ],
  },
  {
    adrCode: 'ADR-004',
    slug: 'threat-quarantine',
    domain: 'Security & CSPM',
    title: 'Serverless Perimeter Threat Quarantine',
    shortTitle: 'Threat Quarantine',
    summary:
      'Event-driven YARA heuristics + ClamAV scanning pipeline at the S3 ingress edge with HMAC-SHA256 signed promotion tags, instant threat quarantine, and 2,596 files/sec throughput.',
    heroDescription:
      'Decouples untrusted upload acceptance from deep malware inspection at the public cloud perimeter — scanning every file with dual YARA + ClamAV engines before promoting cryptographically signed clean objects or isolating threats with SIEM-ready alerts.',
    repoUrl: 'https://github.com/RohitKarra/serverless-perimeter-threat-quarantine',
    repoName: 'serverless-perimeter-threat-quarantine',
    tags: ['AWS Lambda & SQS', 'YARA + ClamAV', 'HMAC-SHA256', 'Terraform', 'Cosign'],
    blueprintKind: 'quarantine',
    headlineMetric: { value: '2,596 / s', label: 'Single-worker throughput' },
    highlights: [
      { label: 'Throughput', value: '2,596 / sec' },
      { label: 'Mean Scan', value: '0.09 ms' },
      { label: 'Integrity', value: 'HMAC-SHA256' },
      { label: 'State Machine', value: '4 Stages' },
    ],
    benchmarks: {
      caption: 'Local VM benchmark (Python 3.12, libyara + labelled signature fallback, 51 × 4 KiB files incl. EICAR)',
      columns: ['Metric', 'Measured Value', 'Notes'],
      rows: [
        { metric: 'Mean / median scan latency', value: '0.09 ms / 0.07 ms', target: 'Both engines active' },
        { metric: 'p95 / max scan latency', value: '0.18 ms / 0.43 ms', target: 'Small-file local profile' },
        { metric: 'EICAR detection rate', value: '1 / 1 flagged (100%)', target: 'Caught by both engines' },
        { metric: 'Single-worker throughput', value: '2,596 files/sec', target: 'Horizontally scalable via Lambda/SQS' },
      ],
    },
    drill: {
      ariaLabel: 'Interactive upload quarantine state machine STAGED to SCANNING to CLEAN or QUARANTINED',
      tiers: ['STAGED', 'SQS Fan-out', 'SCANNING', 'HMAC Sign / Revoke', 'Promoted / Alert'],
      nodes: [
        { id: 'upload', label: 'Public Upload', x: 12, y: 50 },
        { id: 'staging', label: 'Staging S3', x: 34, y: 50 },
        { id: 'worker', label: 'Lambda YARA+ClamAV', x: 58, y: 50 },
        { id: 'clean', label: 'Internal S3 (HMAC)', x: 85, y: 24 },
        { id: 'quarantine', label: 'Quarantine + SIEM', x: 85, y: 76 },
      ],
      edges: [
        ['upload', 'staging'],
        ['staging', 'worker'],
        ['worker', 'clean'],
        ['worker', 'quarantine'],
      ],
      scenarios: [
        {
          id: 'malicious',
          label: 'Malicious payload quarantined',
          steps: [
            {
              label: 'STAGED',
              title: 'Untrusted upload lands in isolated KMS-encrypted staging bucket',
              description: 'The user gets an instant response via presigned URL — zero synchronous scan wait — while S3 ObjectCreated fires an event to SQS (+ DLQ).',
              checks: [
                { text: 'Object written to s3://staging-untrusted/invoice.pdf.exe', status: 'info' },
                { text: 'SQS scan event enqueued with atomic claim token', status: 'pass' },
              ],
              tierStatuses: ['healthy', 'healthy', 'standby', 'standby', 'standby'],
              activeNodes: ['upload', 'staging'],
              flowPath: [['upload', 'staging']],
            },
            {
              label: 'SCANNING',
              title: 'Dual-engine inspection triggers YARA double-extension & EICAR rules',
              description: 'The Lambda worker runs libyara custom rules (suspicious PE, PowerShell cradles, reverse shells, Office macros) alongside ClamAV signatures.',
              checks: [
                { text: 'YARA matched: suspicious_double_extension + eicar_signature', status: 'fail' },
                { text: 'ClamAV verdict: FLAGGED (engine telemetry explicitly recorded)', status: 'fail' },
              ],
              tierStatuses: ['healthy', 'healthy', 'degraded', 'running', 'standby'],
              activeNodes: ['staging', 'worker'],
              failedNodes: ['worker'],
              flowPath: [['staging', 'worker']],
            },
            {
              label: 'QUARANTINED',
              title: 'Object moved to deny-all quarantine bucket + SIEM alert emitted',
              description: 'Staging copy is deleted, permissions are revoked to analyst-only access, and a versioned JSON alert (file.quarantined) publishes to SNS → SIEM/PagerDuty.',
              checks: [
                { text: 'Promoted to internal bucket: NEVER (blocked at perimeter)', status: 'pass' },
                { text: 'SNS alert emitted: event=file.quarantined, sha256 recorded', status: 'pass' },
              ],
              tierStatuses: ['healthy', 'healthy', 'healthy', 'healthy', 'healthy'],
              activeNodes: ['worker', 'quarantine'],
              failedNodes: ['quarantine'],
              flowPath: [['worker', 'quarantine']],
              verdict: 'QUARANTINED — Malicious upload isolated before reaching internal microservices.',
            },
          ],
        },
        {
          id: 'clean-file',
          label: 'Clean file promoted with HMAC tags',
          steps: [
            {
              label: 'SCANNING',
              title: 'Both YARA heuristics and ClamAV pass cleanly in 0.09 ms',
              description: 'Zero rules matched. The state machine computes the SHA-256 digest and signs an HMAC-SHA256 attestation tag.',
              checks: [
                { text: 'YARA (libyara): 0 rule matches', status: 'pass' },
                { text: 'ClamAV: clean', status: 'pass' },
              ],
              tierStatuses: ['healthy', 'healthy', 'healthy', 'running', 'standby'],
              activeNodes: ['upload', 'staging', 'worker'],
              flowPath: [['upload', 'staging'], ['staging', 'worker']],
            },
            {
              label: 'CLEAN',
              title: 'Promoted to internal S3 with verifiable cryptographic metadata',
              description: 'Downstream microservices verify sptq-verdict, sptq-sha256, and sptq-signature in constant time before processing any file.',
              checks: [
                { text: 'Tags attached: sptq-verdict=clean, sptq-signature=hmac-sha256', status: 'pass' },
                { text: 'Staging object cleaned up atomically', status: 'pass' },
              ],
              tierStatuses: ['healthy', 'healthy', 'healthy', 'healthy', 'healthy'],
              activeNodes: ['worker', 'clean'],
              flowPath: [['worker', 'clean']],
              verdict: 'PROMOTED — Clean object delivered with tamper-evident HMAC attestation.',
            },
          ],
        },
      ],
      note: 'Interactive trace of src/state_machine.py, src/scanner.py, and src/signing.py in serverless-perimeter-threat-quarantine.',
    },
    sections: [
      {
        heading: 'Decoupling Upload UX from Deep Inspection',
        body: [
          'Synchronous malware scans stall user uploads and trigger API timeouts, while nightly batch scans leave zero-day payloads sitting inside internal storage for hours. Blocking entire file extensions breaks legitimate business workflows.',
        ],
      },
      {
        heading: 'Zero-Trust Promotion & Honest Engine Telemetry',
        body: [
          'Terraform provisions three KMS-encrypted, public-access-blocked S3 buckets (staging, internal, deny-all quarantine), SQS + DLQ, SNS alerts, and least-privilege Lambda IAM. Clean objects receive constant-time verifiable HMAC-SHA256 tags so downstream services never trust unscanned files.',
          'Every scan verdict explicitly labels which engines actually executed (never disguising a local fallback as a full clamd scan), and CI enforces pytest, Terraform validation, SonarQube SAST, Cosign keyless image signing, and EICAR integration tests.',
        ],
      },
    ],
  },
  {
    adrCode: 'ADR-005',
    slug: 'open-source',
    domain: 'Open Source',
    title: 'Upstream Cloud-Native Open Source',
    shortTitle: 'CNCF & Open Source',
    summary:
      '10 upstream pull requests across Argo Rollouts, Crossplane, Flux CD, OpenTelemetry Collector, OPA Gatekeeper, Akuity Kargo, Pyrra, and Checkmarx KICS — fixing real concurrency, telemetry, and policy bugs.',
    heroDescription:
      'Active upstream engineering across the CNCF and cloud-native ecosystem — diving into Go controllers, OpenTelemetry receivers, and Rego IaC security scanners to fix real production edge cases.',
    repoUrl: 'https://github.com/RohitKarra',
    repoName: 'RohitKarra',
    tags: ['Go', 'Argo Rollouts', 'Crossplane', 'Flux CD', 'OpenTelemetry', 'Gatekeeper'],
    blueprintKind: 'opensource',
    headlineMetric: { value: '10 PRs', label: 'Across 8 OSS projects' },
    highlights: [
      { label: 'Upstream PRs', value: '10 PRs' },
      { label: 'CNCF / OSS Repos', value: '8 Projects' },
      { label: 'Primary Langs', value: 'Go & Rego' },
      { label: 'Focus Areas', value: 'GitOps · OTel · Sec' },
    ],
    isOpenSource: true,
    sections: [
      {
        heading: 'Engineering Inside the Tools I Operate',
        body: [
          'Operating Kubernetes platforms at scale means running directly into subtle controller races, receiver serialization edge cases, and stale IaC rules. Instead of working around upstream bugs indefinitely, I trace them into the Go and Rego source code and submit focused fixes with tests.',
        ],
      },
      {
        heading: 'Breadth Across the Cloud-Native Stack',
        body: [
          'Contributions span progressive delivery (Argo Rollouts, Akuity Kargo), GitOps reconciliation (Flux kustomize-controller), control planes (Crossplane), observability (OpenTelemetry Collector Contrib, Prometheus Pyrra), and policy/IaC security (OPA Gatekeeper, Checkmarx KICS).',
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
