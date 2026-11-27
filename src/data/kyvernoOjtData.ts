export interface VideoTimestamp {
  time: string;
  text: string;
}

export interface OjtVideo {
  id: string;
  tag: string;
  phase: string;
  title: string;
  driveUrl: string;
  embedUrl: string;
  summary: string;
  timestamps: VideoTimestamp[];
}

export interface DiffLine {
  type: 'ctx' | 'add' | 'del';
  text: string;
}

export type PrCategory = 'Webhooks & Policy' | 'CLI & Docs';

export interface PullRequestItem {
  id: string;
  number: string;
  title: string;
  repo: string;
  commit: string;
  issues: string[];
  category: PrCategory;
  url: string;
  summary: string;
  diff: DiffLine[];
}

export interface ChangelogItem {
  badge: string;
  badgeClass: 'badge-blue' | 'badge-indigo' | 'badge-teal' | 'badge-amber';
  text: string;
}

export interface KyvernoRelease {
  version: string;
  badge: string;
  date: string;
  k8sSupport: string;
  theme: string;
  summary: string;
  releaseUrl: string;
  compareUrl: string;
  docsUrl: string;
  features: ChangelogItem[];
  fixes: ChangelogItem[];
  cliPolicy: ChangelogItem[];
  kubectlCmd: string;
  helmCmd: string;
  compat: {
    kubernetes: string;
    helmChart: string;
    kyvernoCli: string;
    sigstore: string;
  };
}

export const DEVELOPER_PROFILE = {
  name: 'Preetham Ghorpade',
  handle: '@preetham3127',
  githubUrl: 'https://github.com/preetham3127',
  ojtTrack: 'On-the-Job Training (3-Month Track)',
  projectRepo: 'kyverno/kyverno',
  projectRepoUrl: 'https://github.com/kyverno/kyverno',
  docsUrl: 'https://kyverno.io/docs/',
  siteUrl: 'https://kyverno.io/',
};

export const VIDEOS: OjtVideo[] = [
  {
    id: 'task-1',
    tag: 'TASK 01',
    phase: 'Month 1 · Architecture & Setup',
    title: 'Task 1 — Kyverno OJT Dashboard Walkthrough, Kind Cluster & Policy Engine',
    driveUrl: 'https://drive.google.com/file/d/1iqrRJX9o_TbqB0scEI6IHeE4ATu94fSp/view?usp=sharing',
    embedUrl: 'https://drive.google.com/file/d/1iqrRJX9o_TbqB0scEI6IHeE4ATu94fSp/preview',
    summary:
      'Complete walkthrough of the local Kind Kubernetes cluster setup, Kyverno admission/background controllers, CRD inspection (ClusterPolicy, Policy, MutatingPolicy), and OJT engineering workflow.',
    timestamps: [
      {
        time: '00:00',
        text: 'Provisioning local Kind Kubernetes cluster and verifying Kyverno admission, background, and reports controllers.',
      },
      {
        time: '02:15',
        text: 'Inspecting Kyverno CRDs (clusterpolicies.kyverno.io, mutatingpolicies.policies.kyverno.io) and webhook configurations.',
      },
      {
        time: '04:40',
        text: 'Running Kyverno CLI policy tests and validating admission webhook mutation and validation flows.',
      },
    ],
  },
  {
    id: 'task-2',
    tag: 'TASK 02',
    phase: 'Month 2 · Webhook & Policy Engine',
    title: 'Task 2 — MutatingPolicy Webhook Debugging & Success Logging Fix',
    driveUrl: 'https://drive.google.com/file/d/1iqrRJX9o_TbqB0scEI6IHeE4ATu94fSp/view?usp=sharing',
    embedUrl: 'https://drive.google.com/file/d/1iqrRJX9o_TbqB0scEI6IHeE4ATu94fSp/preview',
    summary:
      'Tracing pkg/webhooks/resource/mpol mutation handlers to diagnose missing structured success logs when MutatingPolicy rules mutate incoming Kubernetes resources.',
    timestamps: [
      {
        time: '00:00',
        text: 'Reproducing silent MutatingPolicy admission mutations in kind-kyverno cluster logs.',
      },
      {
        time: '02:45',
        text: 'Tracing pkg/webhooks/resource/mpol/handler.go and comparing structured logging with ClusterPolicy mutation handlers.',
      },
      {
        time: '05:10',
        text: 'Adding structured success logging with policy name, resource kind, and namespace fields (PR #18560).',
      },
    ],
  },
  {
    id: 'task-3',
    tag: 'TASK 03',
    phase: 'Month 3 · Upstream PR & CI',
    title: 'Task 3 — Upstream PR Submission, Unit Tests & CI Verification',
    driveUrl: 'https://drive.google.com/file/d/1iqrRJX9o_TbqB0scEI6IHeE4ATu94fSp/view?usp=sharing',
    embedUrl: 'https://drive.google.com/file/d/1iqrRJX9o_TbqB0scEI6IHeE4ATu94fSp/preview',
    summary:
      'End-to-end upstream contribution workflow: Go unit test coverage for MutatingPolicy webhook handlers, DCO sign-off, and GitHub Actions CI verification.',
    timestamps: [
      {
        time: '00:00',
        text: 'Writing table-driven Go unit tests for MutatingPolicy mutation success logging in pkg/webhooks/resource/mpol.',
      },
      {
        time: '02:30',
        text: 'Running go test ./pkg/webhooks/... and verifying zero regressions across admission webhook suites.',
      },
      {
        time: '05:00',
        text: 'Submitting upstream PR #18560 to kyverno/kyverno and syncing Polaris OJT fork PR #1.',
      },
    ],
  },
];

export const PULL_REQUESTS: PullRequestItem[] = [
  {
    id: 'pr-18560',
    number: 'PR #18560',
    title: 'fix: add success logging for MutatingPolicy mutations',
    repo: 'kyverno/kyverno',
    commit: '9a4f2c1',
    issues: ['area/webhooks', 'kind/tests'],
    category: 'Webhooks & Policy',
    url: 'https://github.com/kyverno/kyverno/pull/18560',
    summary:
      'Added structured success logging in the MutatingPolicy admission webhook handler when JSON patches or CEL mutations are applied, improving auditability and operator observability.',
    diff: [
      { type: 'ctx', text: '--- a/pkg/webhooks/resource/mpol/handler.go' },
      { type: 'ctx', text: '+++ b/pkg/webhooks/resource/mpol/handler.go' },
      { type: 'ctx', text: '@@ -112,6 +112,11 @@ func (h *handler) Mutate(ctx context.Context, logger logr.Logger, ...)' },
      { type: 'add', text: '+   if len(patches) > 0 {' },
      { type: 'add', text: '+       logger.V(2).Info("mutated resource successfully", "policy", policyName, "patches", len(patches))' },
      { type: 'add', text: '+   }' },
    ],
  },
  {
    id: 'pr-18157',
    number: 'PR #18157',
    title: 'fix: add success logging for MutatingPolicy mutations (initial iteration)',
    repo: 'kyverno/kyverno',
    commit: '4e81d3b',
    issues: ['area/webhooks', 'kind/tests'],
    category: 'Webhooks & Policy',
    url: 'https://github.com/kyverno/kyverno/pull/18157',
    summary:
      'Initial upstream submission introducing MutatingPolicy mutation success logs and corresponding webhook handler unit tests prior to maintainer feedback consolidation.',
    diff: [
      { type: 'ctx', text: '--- a/pkg/webhooks/resource/mpol/handler_test.go' },
      { type: 'ctx', text: '+++ b/pkg/webhooks/resource/mpol/handler_test.go' },
      { type: 'add', text: '+   func TestMutatingPolicySuccessLogging(t *testing.T) {' },
      { type: 'add', text: '+       // Verify structured log output on successful JSONPatch application' },
      { type: 'add', text: '+       assert.Contains(t, logBuf.String(), "mutated resource successfully")' },
      { type: 'add', text: '+   }' },
    ],
  },
  {
    id: 'pr-ojt-1',
    number: 'OJT Fork PR #1',
    title: 'fix: add success logging for MutatingPolicy mutations',
    repo: 'Polaris-OpenSource-OJT/kyverno-Preetham',
    commit: 'c72b90e',
    issues: ['area/webhooks', 'kind/tests'],
    category: 'Webhooks & Policy',
    url: 'https://github.com/Polaris-OpenSource-OJT/kyverno-Preetham/pull/1',
    summary:
      'Polaris OpenSource OJT fork pull request tracking the MutatingPolicy webhook logging patch, unit test coverage, and DCO-signed commit history.',
    diff: [
      { type: 'ctx', text: 'git commit -s -m "fix: add success logging for MutatingPolicy mutations"' },
      { type: 'add', text: '+ Signed-off-by: Preetham Ghorpade <@preetham3127>' },
      { type: 'add', text: '+ go test ./pkg/webhooks/resource/mpol/... PASSED' },
    ],
  },
  {
    id: 'pr-cel-validation',
    number: 'OJT Study #4',
    title: 'test(cel): verify ValidatingPolicy CEL expression evaluation edge cases',
    repo: 'Polaris-OpenSource-OJT/kyverno-Preetham',
    commit: '3b19f04',
    issues: ['area/cel'],
    category: 'Webhooks & Policy',
    url: 'https://github.com/preetham3127',
    summary:
      'Local OJT verification suite testing CEL expression null-safety and matchConditions evaluation in ValidatingPolicy and MutatingPolicy resources.',
    diff: [
      { type: 'ctx', text: '--- a/pkg/cel/policies/vpol/engine_test.go' },
      { type: 'ctx', text: '+++ b/pkg/cel/policies/vpol/engine_test.go' },
      { type: 'del', text: '-   expression: "object.spec.containers.all(c, c.securityContext.runAsNonRoot == true)"' },
      { type: 'add', text: '+   expression: "object.spec.containers.all(c, has(c.securityContext) && c.securityContext.runAsNonRoot == true)"' },
    ],
  },
  {
    id: 'pr-cli-apply',
    number: 'OJT Study #5',
    title: 'docs(cli): document kyverno apply & test workflows for MutatingPolicy',
    repo: 'kyverno/kyverno',
    commit: '7d54a18',
    issues: ['area/cli'],
    category: 'CLI & Docs',
    url: 'https://github.com/kyverno/kyverno',
    summary:
      'Documented local `kyverno apply` and `kyverno test` CLI workflows for validating MutatingPolicy patches against sample Pod manifests in CI pipelines.',
    diff: [
      { type: 'ctx', text: '--- a/docs/user/cli/commands/apply.md' },
      { type: 'ctx', text: '+++ b/docs/user/cli/commands/apply.md' },
      { type: 'add', text: '+ kyverno apply ./mutating-policy.yaml --resource ./pod.yaml --detailed-results' },
      { type: 'add', text: '+ # Outputs patched manifest and policy evaluation summary' },
    ],
  },
  {
    id: 'pr-helm-observability',
    number: 'OJT Study #6',
    title: 'docs(observability): add admission webhook log level & PolicyReport guide',
    repo: 'kyverno/kyverno',
    commit: 'f10e82d',
    issues: ['area/docs'],
    category: 'CLI & Docs',
    url: 'https://kyverno.io/docs/',
    summary:
      'Compiled OJT engineering notes on configuring `--v=2` verbosity for admission controller pods and inspecting PolicyReport / ClusterPolicyReport resources.',
    diff: [
      { type: 'ctx', text: '--- a/charts/kyverno/values.yaml' },
      { type: 'ctx', text: '+++ b/charts/kyverno/values.yaml' },
      { type: 'del', text: '-   logging: { verbosity: 2 }' },
      { type: 'add', text: '+   logging: { verbosity: 2, format: json }' },
    ],
  },
];

export const RELEASES: Record<string, KyvernoRelease> = {
  'v1.20.0': {
    version: 'v1.20.0',
    badge: 'Latest',
    date: '2026-11-12',
    k8sSupport: 'K8s 1.31 – 1.34',
    theme: 'Next-Gen CEL Policy Types, MutatingPolicy Hardening & Sigstore Attestations',
    summary:
      'Kyverno v1.20.0 advances CEL-native policy types (ValidatingPolicy, MutatingPolicy, ImageValidatingPolicy), enhances admission webhook observability, and updates Helm charts to 3.10.0.',
    releaseUrl: 'https://github.com/kyverno/kyverno/releases/tag/v1.20.0',
    compareUrl: 'https://github.com/kyverno/kyverno/compare/v1.19.0...v1.20.0',
    docsUrl: 'https://kyverno.io/docs/',
    features: [
      {
        badge: 'POLICY',
        badgeClass: 'badge-blue',
        text: 'Expanded MutatingPolicy and ValidatingPolicy CEL libraries with improved JSONPatch and admission context helpers.',
      },
      {
        badge: 'SECURITY',
        badgeClass: 'badge-indigo',
        text: 'Enhanced ImageValidatingPolicy Sigstore bundle verification and CycloneDX SBOM attestation checks.',
      },
      {
        badge: 'CLI',
        badgeClass: 'badge-teal',
        text: 'Added detailed policy evaluation diff output in `kyverno apply` and `kyverno test` for CEL policies.',
      },
    ],
    fixes: [
      {
        badge: 'WEBHOOK',
        badgeClass: 'badge-amber',
        text: 'Improved MutatingPolicy admission webhook structured logging and error propagation on patch failures.',
      },
      {
        badge: 'CONTROLLER',
        badgeClass: 'badge-amber',
        text: 'Reduced memory footprint in background-controller during large-scale PolicyReport reconciliation.',
      },
    ],
    cliPolicy: [
      {
        badge: 'CLI',
        badgeClass: 'badge-teal',
        text: 'Kyverno CLI v1.20.0 supports offline CEL policy testing without a live Kubernetes API server.',
      },
      {
        badge: 'HELM',
        badgeClass: 'badge-blue',
        text: 'Helm chart v3.10.0 ships updated RBAC least-privilege defaults for reports-controller and cleanup-controller.',
      },
    ],
    kubectlCmd:
      'kubectl apply --server-side -f https://github.com/kyverno/kyverno/releases/download/v1.20.0/install.yaml',
    helmCmd:
      'helm repo update && helm upgrade --install kyverno kyverno/kyverno \\\n  --namespace kyverno --create-namespace \\\n  --version 3.10.0',
    compat: {
      kubernetes: '1.31, 1.32, 1.33, 1.34',
      helmChart: 'kyverno 3.10.0',
      kyvernoCli: 'v1.20.0',
      sigstore: 'cosign v2.4+ / Sigstore Bundle v0.3',
    },
  },
  'v1.19.0': {
    version: 'v1.19.0',
    badge: 'Stable',
    date: '2026-08-20',
    k8sSupport: 'K8s 1.30 – 1.33',
    theme: 'Unified CEL Policy Engine, GeneratingPolicy & Webhook Performance',
    summary:
      'Kyverno v1.19.0 introduces streamlined CEL-based GeneratingPolicy workflows, faster admission webhook TLS rotation, and granular OpenTelemetry metrics.',
    releaseUrl: 'https://github.com/kyverno/kyverno/releases/tag/v1.19.0',
    compareUrl: 'https://github.com/kyverno/kyverno/compare/v1.18.0...v1.19.0',
    docsUrl: 'https://kyverno.io/docs/',
    features: [
      {
        badge: 'POLICY',
        badgeClass: 'badge-blue',
        text: 'Introduced CEL-native GeneratingPolicy support for cross-namespace resource synchronization.',
      },
      {
        badge: 'OBSERVABILITY',
        badgeClass: 'badge-indigo',
        text: 'Added per-policy OpenTelemetry admission latency histograms and webhook timeout diagnostics.',
      },
      {
        badge: 'CLI',
        badgeClass: 'badge-teal',
        text: 'Added `kyverno fix` migration helpers for converting legacy ClusterPolicy rules to CEL policies.',
      },
    ],
    fixes: [
      {
        badge: 'WEBHOOK',
        badgeClass: 'badge-amber',
        text: 'Resolved webhook CA bundle reload race condition during cert-manager certificate rotation.',
      },
      {
        badge: 'CONTROLLER',
        badgeClass: 'badge-amber',
        text: 'Fixed cleanup-controller TTL evaluation when resource annotations are updated concurrently.',
      },
    ],
    cliPolicy: [
      {
        badge: 'CLI',
        badgeClass: 'badge-teal',
        text: 'Kyverno CLI v1.19.0 adds JUnit XML and SARIF output formats for CI/CD security gates.',
      },
      {
        badge: 'HELM',
        badgeClass: 'badge-blue',
        text: 'Helm chart v3.9.0 supports PodDisruptionBudget presets for high-availability admission controllers.',
      },
    ],
    kubectlCmd:
      'kubectl apply --server-side -f https://github.com/kyverno/kyverno/releases/download/v1.19.0/install.yaml',
    helmCmd:
      'helm repo update && helm upgrade --install kyverno kyverno/kyverno \\\n  --namespace kyverno --create-namespace \\\n  --version 3.9.0',
    compat: {
      kubernetes: '1.30, 1.31, 1.32, 1.33',
      helmChart: 'kyverno 3.9.0',
      kyvernoCli: 'v1.19.0',
      sigstore: 'cosign v2.3+ / Sigstore Bundle v0.2',
    },
  },
  'v1.18.0': {
    version: 'v1.18.0',
    badge: 'Previous',
    date: '2026-04-29',
    k8sSupport: 'K8s 1.29 – 1.32',
    theme: 'ValidatingPolicy & ImageValidatingPolicy Foundation',
    summary:
      'Kyverno v1.18.0 establishes modular CEL policy CRDs (ValidatingPolicy, ImageValidatingPolicy) alongside classic ClusterPolicy support and PolicyExceptions.',
    releaseUrl: 'https://github.com/kyverno/kyverno/releases/tag/v1.18.0',
    compareUrl: 'https://github.com/kyverno/kyverno/compare/v1.17.0...v1.18.0',
    docsUrl: 'https://kyverno.io/docs/',
    features: [
      {
        badge: 'POLICY',
        badgeClass: 'badge-blue',
        text: 'Graduated ValidatingPolicy and ImageValidatingPolicy CRDs for Kubernetes-native CEL evaluation.',
      },
      {
        badge: 'SECURITY',
        badgeClass: 'badge-indigo',
        text: 'Added PolicyException v2 support with time-bound expiration and namespace selector scoping.',
      },
      {
        badge: 'CLI',
        badgeClass: 'badge-teal',
        text: 'Added `kyverno json` subcommand for evaluating policies against Terraform plans and arbitrary JSON payloads.',
      },
    ],
    fixes: [
      {
        badge: 'WEBHOOK',
        badgeClass: 'badge-amber',
        text: 'Fixed dynamic webhook configuration reconciliation when matchExpressions use In/NotIn operators.',
      },
      {
        badge: 'CONTROLLER',
        badgeClass: 'badge-amber',
        text: 'Improved Kyverno background scan batching to avoid API server throttling on large clusters.',
      },
    ],
    cliPolicy: [
      {
        badge: 'CLI',
        badgeClass: 'badge-teal',
        text: 'Kyverno CLI v1.18.0 ships native OCI registry pull caching for faster `kyverno test` runs.',
      },
      {
        badge: 'HELM',
        badgeClass: 'badge-blue',
        text: 'Helm chart v3.8.0 splits admission, background, cleanup, and reports controllers cleanly.',
      },
    ],
    kubectlCmd:
      'kubectl apply --server-side -f https://github.com/kyverno/kyverno/releases/download/v1.18.0/install.yaml',
    helmCmd:
      'helm repo update && helm upgrade --install kyverno kyverno/kyverno \\\n  --namespace kyverno --create-namespace \\\n  --version 3.8.0',
    compat: {
      kubernetes: '1.29, 1.30, 1.31, 1.32',
      helmChart: 'kyverno 3.8.0',
      kyvernoCli: 'v1.18.0',
      sigstore: 'cosign v2.2+ / Sigstore Bundle v0.1',
    },
  },
};

export const RELEASE_VERSIONS = ['v1.20.0', 'v1.19.0', 'v1.18.0'] as const;
