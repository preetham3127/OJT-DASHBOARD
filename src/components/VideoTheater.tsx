import { Copy, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { VIDEOS } from '../data/kyvernoOjtData';

interface VideoTheaterProps {
  onCopy: (text: string, message?: string) => void;
}

export function VideoTheater({ onCopy }: VideoTheaterProps) {
  const [activeVideoId, setActiveVideoId] = useState<string>(VIDEOS[0].id);
  const activeVideo = VIDEOS.find((v) => v.id === activeVideoId) || VIDEOS[0];

  return (
    <section id="videos" aria-labelledby="videos-heading">
      <div className="section-header">
        <div>
          <div className="section-kicker">Section 01 · Engineering Walkthroughs</div>
          <h2 className="section-title" id="videos-heading">
            Recorded OJT Task Video Theater
          </h2>
          <p className="section-desc">
            Select any recorded task below to load the embedded player, inspect technical timestamps, or open the original Google Drive recording.
          </p>
        </div>
      </div>

      <div className="theater-grid">
        {/* Primary Embedded Theater Player */}
        <div className="card theater-main">
          <div className="video-frame-wrap">
            <iframe
              src={activeVideo.embedUrl}
              title={activeVideo.title}
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          </div>
          <div className="theater-details">
            <div className="theater-meta-row">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge badge-blue mono">{activeVideo.tag}</span>
                <span className="badge badge-teal">{activeVideo.phase}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onCopy(activeVideo.driveUrl, 'Video URL copied to clipboard')}
                >
                  <Copy size={13} aria-hidden="true" />
                  Copy Video URL
                </button>
                <a
                  className="btn btn-sm btn-primary"
                  href={activeVideo.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Google Drive
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            <h3 className="theater-title">{activeVideo.title}</h3>
            <p className="theater-summary">{activeVideo.summary}</p>

            <div className="theater-notes-box">
              <h4 className="theater-notes-title">Technical Breakdown &amp; Key Timestamps</h4>
              <ul className="timestamp-list">
                {activeVideo.timestamps.map((ts) => (
                  <li key={`${activeVideo.id}-${ts.time}`}>
                    <span className="timestamp-tag">{ts.time}</span>
                    <span>{ts.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Selectable Task Cards */}
        <div className="video-selector-list" role="listbox" aria-label="Recorded OJT Task Videos">
          {VIDEOS.map((video) => {
            const isActive = video.id === activeVideo.id;
            return (
              <div
                key={video.id}
                className={`card video-card ${isActive ? 'active' : ''}`}
                role="option"
                aria-selected={isActive}
                tabIndex={0}
                onClick={() => setActiveVideoId(video.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveVideoId(video.id);
                  }
                }}
              >
                <div className="video-card-header">
                  <span className={`badge ${isActive ? 'badge-blue' : 'badge-slate'} mono`}>
                    {video.tag}
                  </span>
                  <span className={`badge ${isActive ? 'badge-teal' : 'badge-slate'}`}>
                    {isActive ? 'Now Playing' : video.phase}
                  </span>
                </div>
                <h3 className="video-card-title">{video.title}</h3>
                <p className="video-card-summary">{video.summary}</p>
                <div className="video-card-actions">
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onCopy(video.driveUrl, 'Video URL copied to clipboard');
                    }}
                  >
                    Copy Video URL
                  </button>
                  <a
                    className="btn btn-sm"
                    href={video.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Open in Google Drive
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
