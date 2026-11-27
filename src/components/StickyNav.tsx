interface StickyNavProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'videos', label: '01. Recorded Task Videos' },
  { id: 'pull-requests', label: '02. Pull Requests & PR Log' },
  { id: 'release-docs', label: '03. Release Docs Explorer' },
];

const MILESTONES = [
  'Month 1: Dev Setup & Policy Engine',
  'Month 2: Webhook & Logging PRs',
  'Month 3: Upstream CI & Release Docs',
];

export function StickyNav({ activeSection }: StickyNavProps) {
  return (
    <nav className="sticky-nav-wrapper" aria-label="Dashboard sections">
      <div className="container">
        <div className="sticky-nav-inner">
          <div className="nav-tabs">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                className={`nav-tab ${activeSection === item.id ? 'active' : ''}`}
                href={`#${item.id}`}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="milestone-strip" aria-label="OJT 3-Month Milestones">
            {MILESTONES.map((milestone) => (
              <span key={milestone} className="milestone-item">
                <span className="milestone-dot" />
                {milestone}
              </span>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
