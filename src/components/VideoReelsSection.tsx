import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { VIDEO_REELS } from '@/data/siteData';
import { VideoReelItem } from '@/types';
import './VideoReelsSection.css';

interface VideoReelsSectionProps {
  onSelectReel: (reel: VideoReelItem) => void;
}

export const VideoReelsSection: React.FC<VideoReelsSectionProps> = ({
  onSelectReel,
}) => {
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = 5;
  const maxStart = Math.max(0, VIDEO_REELS.length - visibleCount);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  const visibleReels = VIDEO_REELS.slice(startIndex, startIndex + visibleCount);

  return (
    <section className="reels-section" aria-label="Product stories and video reels">
      <div className="container reels-wrapper">
        <button
          type="button"
          className="reels-nav-btn"
          aria-label="Previous video reels"
          onClick={handlePrev}
        >
          <ArrowLeft size={16} strokeWidth={1.6} />
        </button>

        <div className="reels-grid">
          {visibleReels.map((reel) => (
            <article
              key={reel.id}
              className="reel-card"
              onClick={() => onSelectReel(reel)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectReel(reel);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Play ${reel.title}`}
            >
              <div className="reel-thumb">
                <span className="reel-play-btn" aria-hidden="true">
                  <Play size={14} fill="#1f1c19" color="#1f1c19" />
                </span>
              </div>
              <div className="reel-footer">
                <span className="reel-label">{reel.label}</span>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="reels-nav-btn"
          aria-label="Next video reels"
          onClick={handleNext}
        >
          <ArrowRight size={16} strokeWidth={1.6} />
        </button>
      </div>
    </section>
  );
};
