import { useEffect } from 'react';
import type { KyvernoRelease } from '../data/kyvernoOjtData';
import { ReleaseDocBody } from './ReleaseDocsSection';

interface DocReaderModalProps {
  isOpen: boolean;
  release: KyvernoRelease;
  keyword: string;
  onClose: () => void;
  onCopy: (text: string, message?: string) => void;
}

export function DocReaderModal({
  isOpen,
  release,
  keyword,
  onClose,
  onCopy,
}: DocReaderModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-doc-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-topbar">
          <div className="flex items-center gap-2.5">
            <span className="badge badge-blue mono">{release.version}</span>
            <strong id="modal-doc-title" style={{ fontSize: '14px' }}>
              Kyverno — Full-Page Release Doc Reader
            </strong>
          </div>
          <button type="button" className="btn btn-sm" onClick={onClose}>
            Close Reader (Esc)
          </button>
        </div>
        <div className="modal-body">
          <ReleaseDocBody release={release} keyword={keyword} onCopy={onCopy} />
        </div>
      </div>
    </div>
  );
}
