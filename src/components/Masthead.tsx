import { BookOpen, Github } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/kyvernoOjtData';

export function Masthead() {
  return (
    <header className="masthead">
      <div className="container">
        <div className="masthead-top">
          <div className="brand-lockup">
            <div className="brand-icon">
              <img
                src="/kyverno-logo.svg"
                alt="Kyverno Official Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="brand-title-group">
              <span className="brand-kicker">KYVERNO · CNCF Policy Engine</span>
              <h1>KYVERNO — OJT Engineering Dashboard</h1>
              <p className="brand-subtitle">
                Kubernetes-Native Policy Management, Admission Webhooks &amp; Open-Source Contributions
              </p>
              <div className="contributor-pills">
                <span className="pill pill-accent">{DEVELOPER_PROFILE.name}</span>
                <span className="pill pill-mono">GitHub: {DEVELOPER_PROFILE.handle}</span>
                <span className="pill">{DEVELOPER_PROFILE.ojtTrack}</span>
              </div>
            </div>
          </div>

          <div className="masthead-actions">
            <a
              className="btn btn-github"
              href={DEVELOPER_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Preetham Ghorpade GitHub profile in a new tab"
            >
              <Github size={15} aria-hidden="true" />
              {DEVELOPER_PROFILE.handle}
            </a>
            <a
              className="btn"
              href={DEVELOPER_PROFILE.projectRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={15} aria-hidden="true" />
              {DEVELOPER_PROFILE.projectRepo}
            </a>
            <a
              className="btn btn-primary"
              href={DEVELOPER_PROFILE.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <BookOpen size={15} aria-hidden="true" />
              Official Docs
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
