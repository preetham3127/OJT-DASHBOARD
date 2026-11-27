import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { PULL_REQUESTS, type PrCategory } from '../data/kyvernoOjtData';

type FilterValue = 'all' | PrCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: `All PRs (${PULL_REQUESTS.length})` },
  {
    value: 'Webhooks & Policy',
    label: `Webhooks & Policy (${PULL_REQUESTS.filter((p) => p.category === 'Webhooks & Policy').length})`,
  },
  {
    value: 'CLI & Docs',
    label: `CLI & Docs (${PULL_REQUESTS.filter((p) => p.category === 'CLI & Docs').length})`,
  },
];

export function PullRequestsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [openDiffIds, setOpenDiffIds] = useState<Record<string, boolean>>({});

  const filteredPrs =
    activeFilter === 'all'
      ? PULL_REQUESTS
      : PULL_REQUESTS.filter((pr) => pr.category === activeFilter);

  const toggleDiff = (id: string) => {
    setOpenDiffIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="pull-requests" aria-labelledby="prs-heading">
      <div className="section-header">
        <div>
          <div className="section-kicker">Section 02 · Open-Source Contributions</div>
          <h2 className="section-title" id="prs-heading">
            Upstream &amp; OJT Pull Requests Portfolio
          </h2>
          <p className="section-desc">
            Verified pull requests across <code>kyverno/kyverno</code> and the Polaris OJT fork, complete with commit SHAs, labels, and expandable technical diffs.
          </p>
        </div>
      </div>

      <div className="pr-toolbar">
        <div className="filter-group" role="group" aria-label="Filter pull requests by category">
          {FILTERS.map((filter) => (
            <button
              key={filter.value}
              type="button"
              className={`filter-btn ${activeFilter === filter.value ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <div className="pr-stats">
          <span>
            Showing <strong>{filteredPrs.length}</strong> of {PULL_REQUESTS.length} contributions
          </span>
          <span>·</span>
          <span className="mono">Repo: kyverno/kyverno</span>
        </div>
      </div>

      {/* Filterable PR Table */}
      <div className="card pr-table-card">
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>PR / Repository</th>
                <th>Title &amp; Technical Summary</th>
                <th>Category</th>
                <th>Commit SHA</th>
                <th>Labels / Scope</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredPrs.map((pr) => {
                const catBadgeClass =
                  pr.category === 'Webhooks & Policy' ? 'badge-blue' : 'badge-teal';
                return (
                  <tr key={pr.id}>
                    <td>
                      <a
                        className="pr-link-title mono"
                        href={pr.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {pr.number}
                      </a>
                      <span className="pr-repo-sub">{pr.repo}</span>
                    </td>
                    <td>
                      <a
                        className="pr-link-title"
                        href={pr.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {pr.title}
                      </a>
                    </td>
                    <td>
                      <span className={`badge ${catBadgeClass}`}>{pr.category}</span>
                    </td>
                    <td>
                      <span className="commit-chip">{pr.commit}</span>
                    </td>
                    <td>
                      {pr.issues.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {pr.issues.map((issue) => (
                            <span key={issue} className="badge badge-slate mono">
                              {issue}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span style={{ color: 'var(--ink-subtle)' }}>—</span>
                      )}
                    </td>
                    <td>
                      <a
                        className="btn btn-sm"
                        href={pr.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View PR
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Expandable Technical Card Grid */}
      <div className="pr-cards-grid">
        {filteredPrs.map((pr) => {
          const catBadgeClass =
            pr.category === 'Webhooks & Policy' ? 'badge-blue' : 'badge-teal';
          const issuesText = pr.issues.length ? pr.issues.join(', ') : 'OJT / Standalone';
          const isOpen = Boolean(openDiffIds[pr.id]);

          return (
            <article key={pr.id} className="card pr-detail-card">
              <div className="pr-detail-top">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={`badge ${catBadgeClass} mono`}>{pr.number}</span>
                  <span className="commit-chip">{pr.commit}</span>
                  <span className="badge badge-slate mono">{issuesText}</span>
                </div>
                <a
                  className="btn btn-sm"
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>

              <h3 className="pr-detail-title">
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'inherit' }}
                >
                  {pr.title}
                </a>
              </h3>

              <p className="pr-detail-summary">{pr.summary}</p>

              <button
                type="button"
                className="pr-diff-toggle"
                aria-expanded={isOpen}
                onClick={() => toggleDiff(pr.id)}
              >
                <span>{isOpen ? 'Hide Technical Diff' : 'Inspect Technical Diff'}</span>
                {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>

              {isOpen && (
                <div className="pr-diff-panel">
                  {pr.diff.map((line, idx) => {
                    const cls =
                      line.type === 'add'
                        ? 'diff-add'
                        : line.type === 'del'
                          ? 'diff-del'
                          : 'diff-ctx';
                    return (
                      <span key={idx} className={cls}>
                        {line.text}
                      </span>
                    );
                  })}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
