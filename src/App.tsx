import { Check, Github } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { DocReaderModal } from './components/DocReaderModal';
import { Masthead } from './components/Masthead';
import { PullRequestsSection } from './components/PullRequestsSection';
import { ReleaseDocsSection } from './components/ReleaseDocsSection';
import { StickyNav } from './components/StickyNav';
import { VideoTheater } from './components/VideoTheater';
import { DEVELOPER_PROFILE, RELEASES } from './data/kyvernoOjtData';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('videos');
  const [activeReleaseVersion, setActiveReleaseVersion] = useState<string>('v1.20.0');
  const [docKeyword, setDocKeyword] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('Copied to clipboard');
  const [showToast, setShowToast] = useState<boolean>(false);
  const toastTimerRef = useRef<number | null>(null);

  const triggerToast = useCallback((message = 'Copied to clipboard') => {
    setToastMessage(message);
    setShowToast(true);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setShowToast(false);
    }, 2400);
  }, []);

  const handleCopy = useCallback(
    async (text: string, successMessage?: string) => {
      try {
        await navigator.clipboard.writeText(text);
        triggerToast(successMessage || 'Copied to clipboard');
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        triggerToast(successMessage || 'Copied to clipboard');
      }
    },
    [triggerToast]
  );

  useEffect(() => {
    const sectionIds = ['videos', 'pull-requests', 'release-docs'];

    const onScroll = () => {
      const scrollPos = window.scrollY + 120;
      let currentId = 'videos';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          currentId = id;
        }
      }
      setActiveSection(currentId);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeRelease = RELEASES[activeReleaseVersion] || RELEASES['v1.20.0'];

  return (
    <>
      <Masthead />
      <StickyNav activeSection={activeSection} />

      <main className="container main-content">
        <VideoTheater onCopy={handleCopy} />
        <PullRequestsSection />
        <ReleaseDocsSection
          activeVersion={activeReleaseVersion}
          onSelectVersion={setActiveReleaseVersion}
          keyword={docKeyword}
          onKeywordChange={setDocKeyword}
          onOpenModal={() => setIsModalOpen(true)}
          onCopy={handleCopy}
        />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-inner">
            <div className="flex flex-wrap items-center gap-2">
              <strong>
                {DEVELOPER_PROFILE.name} (
                <a
                  href={DEVELOPER_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono inline-flex items-center gap-1"
                >
                  <Github size={13} aria-hidden="true" />
                  {DEVELOPER_PROFILE.handle}
                </a>
                )
              </strong>
              <span>— Kyverno OJT Engineering Track</span>
            </div>
            <div className="footer-links">
              <a href="#videos">01. Task Videos</a>
              <a href="#pull-requests">02. Pull Requests</a>
              <a href="#release-docs">03. Release Docs</a>
              <a
                href={DEVELOPER_PROFILE.projectRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {DEVELOPER_PROFILE.projectRepo}
              </a>
              <a
                href={DEVELOPER_PROFILE.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                kyverno.io
              </a>
            </div>
          </div>
        </div>
      </footer>

      <DocReaderModal
        isOpen={isModalOpen}
        release={activeRelease}
        keyword={docKeyword}
        onClose={() => setIsModalOpen(false)}
        onCopy={handleCopy}
      />

      <div
        className={`toast ${showToast ? 'show' : ''}`}
        role="status"
        aria-live="polite"
      >
        <Check size={15} color="#38BDF8" strokeWidth={2.5} aria-hidden="true" />
        <span>{toastMessage}</span>
      </div>
    </>
  );
}

export default App;
