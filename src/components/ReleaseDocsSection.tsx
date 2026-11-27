import { Copy, ExternalLink, Maximize2, Search } from 'lucide-react';
import {
  RELEASE_VERSIONS,
  RELEASES,
  type ChangelogItem,
  type KyvernoRelease,
} from '../data/kyvernoOjtData';

interface ReleaseDocBodyProps {
  release: KyvernoRelease;
  keyword: string;
  onCopy: (text: string, message?: string) => void;
}

function filterItems(items: ChangelogItem[], keyword: string) {
  if (!keyword.trim()) return items;
  const q = keyword.trim().toLowerCase();
  return items.filter(
    (item) =>
      item.text.toLowerCase().includes(q) || item.badge.toLowerCase().includes(q)
  );
}

function ChangelogList({ items }: { items: ChangelogItem[] }) {
  if (items.length === 0) {
    return (
      <li className="changelog-item" style={{ color: 'var(--ink-subtle)' }}>
        No matching changelog entries for current filter.
      </li>
    );
  }

  return (
    <>
      {items.map((item, idx) => (
        <li key={idx} className="changelog-item">
          <span className={`badge ${item.badgeClass} mono`}>{item.badge}</span>
          <span>{item.text}</span>
        </li>
      ))}
    </>
  );
}

export function ReleaseDocBody({ release, keyword, onCopy }: ReleaseDocBodyProps) {
  const featItems = filterItems(release.features, keyword);
  const fixItems = filterItems(release.fixes, keyword);
  const cliItems = filterItems(release.cliPolicy, keyword);

  return (
    <div className="docs-pane">
      <div className="docs-pane-header" id="doc-overview">
        <div className="docs-pane-title-row">
          <h3 className="docs-pane-title">
            Kyverno <span className="mono">{release.version}</span> Release Documentation
          </h3>
          <span className="badge badge-blue mono">{release.k8sSupport}</span>
        </div>
        <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--ink-muted)' }}>
          {release.summary}
        </p>
        <div className="docs-pane-links">
          <a
            className="btn btn-sm btn-primary"
            href={release.releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub Release {release.version}
            <ExternalLink size={12} aria-hidden="true" />
          </a>
          <a
            className="btn btn-sm"
            href={release.compareUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Full Changelog Diff
            <ExternalLink size={12} aria-hidden="true" />
          </a>
          <a
            className="btn btn-sm"
            href={release.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Kyverno Docs
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="docs-section" id="doc-api-crd">
        <h4>Policy &amp; CRD Changes · Categorized Changelog</h4>
        <div className="changelog-group">
          <div className="changelog-group-title">Features &amp; KEPs</div>
          <ul className="changelog-list">
            <ChangelogList items={featItems} />
          </ul>
        </div>
        <div className="changelog-group">
          <div className="changelog-group-title">Webhook &amp; Controller Fixes</div>
          <ul className="changelog-list">
            <ChangelogList items={fixItems} />
          </ul>
        </div>
      </div>

      <div className="docs-section" id="doc-runtime-scheduler">
        <h4>CLI &amp; Helm Chart Updates</h4>
        <div className="changelog-group">
          <div className="changelog-group-title">Kyverno CLI &amp; Helm</div>
          <ul className="changelog-list">
            <ChangelogList items={cliItems} />
          </ul>
        </div>
      </div>

      <div className="docs-section" id="doc-install-cli">
        <h4>
          Install / Upgrade CLI (<span className="mono">{release.version}</span>)
        </h4>
        <div className="code-block-card">
          <div className="code-block-header">
            <span>kubectl apply --server-side</span>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => onCopy(release.kubectlCmd, 'CLI command copied to clipboard')}
            >
              <Copy size={12} aria-hidden="true" />
              Copy Command
            </button>
          </div>
          <pre className="code-block-pre">{release.kubectlCmd}</pre>
        </div>
        <div className="code-block-card">
          <div className="code-block-header">
            <span>Helm Chart Upgrade / Install</span>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => onCopy(release.helmCmd, 'CLI command copied to clipboard')}
            >
              <Copy size={12} aria-hidden="true" />
              Copy Command
            </button>
          </div>
          <pre className="code-block-pre">{release.helmCmd}</pre>
        </div>
      </div>

      <div className="docs-section" id="doc-compatibility">
        <h4>
          Compatibility Matrix (<span className="mono">{release.version}</span>)
        </h4>
        <div className="card" style={{ overflow: 'hidden' }}>
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Component</th>
                  <th>Supported Version / Requirement</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Kubernetes</strong>
                  </td>
                  <td className="mono">{release.compat.kubernetes}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Helm Chart</strong>
                  </td>
                  <td className="mono">{release.compat.helmChart}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Kyverno CLI</strong>
                  </td>
                  <td className="mono">{release.compat.kyvernoCli}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Sigstore / Cosign</strong>
                  </td>
                  <td className="mono">{release.compat.sigstore}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ReleaseDocsSectionProps {
  activeVersion: string;
  onSelectVersion: (version: string) => void;
  keyword: string;
  onKeywordChange: (val: string) => void;
  onOpenModal: () => void;
  onCopy: (text: string, message?: string) => void;
}

export function ReleaseDocsSection({
  activeVersion,
  onSelectVersion,
  keyword,
  onKeywordChange,
  onOpenModal,
  onCopy,
}: ReleaseDocsSectionProps) {
  const activeRelease = RELEASES[activeVersion] || RELEASES['v1.20.0'];

  return (
    <section id="release-docs" aria-labelledby="docs-heading">
      <div className="section-header">
        <div>
          <div className="section-kicker">Section 03 · Release Documentation</div>
          <h2 className="section-title" id="docs-heading">
            Interactive Release Docs Explorer (Last 3 Versions)
          </h2>
          <p className="section-desc">
            Explore Policy/CRD changes, webhook &amp; controller fixes, Helm/kubectl upgrade commands, and dependency compatibility for <code>v1.20.0</code>, <code>v1.19.0</code>, and <code>v1.18.0</code>.
          </p>
        </div>
        <button type="button" className="btn" onClick={onOpenModal}>
          <Maximize2 size={14} aria-hidden="true" />
          Open Full-Page Doc Reader
        </button>
      </div>

      {/* Top Version Selector Cards */}
      <div className="version-cards-grid">
        {RELEASE_VERSIONS.map((ver) => {
          const rel = RELEASES[ver];
          const isActive = ver === activeVersion;
          const badgeClass = ver === 'v1.20.0' ? 'badge-teal' : 'badge-slate';
          return (
            <div
              key={ver}
              className={`card version-card ${isActive ? 'active' : ''}`}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              onClick={() => onSelectVersion(ver)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectVersion(ver);
                }
              }}
            >
              <div className="version-card-top">
                <span className="version-tag">{rel.version}</span>
                <span className={`badge ${badgeClass}`}>{rel.badge}</span>
              </div>
              <div className="version-meta">
                <span className="mono">{rel.date}</span>
                <span>·</span>
                <span className="mono">{rel.k8sSupport}</span>
              </div>
              <div className="version-theme">{rel.theme}</div>
              <div className="version-active-indicator">
                <span>{isActive ? 'Viewing Interactive Docs' : 'View Interactive Docs'}</span>
                <span>&rarr;</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Two-Column Documentation Page View */}
      <div className="card docs-explorer-shell">
        <aside className="docs-sidebar" aria-label="Release documentation navigation">
          <div className="docs-search-wrap">
            <Search size={14} className="docs-search-icon" aria-hidden="true" />
            <input
              type="text"
              className="docs-search-input"
              value={keyword}
              onChange={(e) => onKeywordChange(e.target.value)}
              placeholder="Filter changelog (e.g. CEL, Helm, Webhook)..."
              aria-label="Filter changelog entries"
            />
          </div>
          <div>
            <div className="docs-toc-label">On This Release</div>
            <ul className="docs-toc">
              <li>
                <a href="#doc-overview" className="active">
                  Overview &amp; Highlights
                </a>
              </li>
              <li>
                <a href="#doc-api-crd">Policy &amp; CRD Changes</a>
              </li>
              <li>
                <a href="#doc-runtime-scheduler">CLI &amp; Helm Updates</a>
              </li>
              <li>
                <a href="#doc-install-cli">Install / Upgrade CLI</a>
              </li>
              <li>
                <a href="#doc-compatibility">Compatibility Matrix &amp; Links</a>
              </li>
            </ul>
          </div>
        </aside>

        <ReleaseDocBody release={activeRelease} keyword={keyword} onCopy={onCopy} />
      </div>
    </section>
  );
}
