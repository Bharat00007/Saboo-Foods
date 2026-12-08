import React from 'react';
import { MARQUEE_ITEMS } from '@/data/siteData';
import './MarqueeStrip.css';

const StarIcon: React.FC = () => (
  <svg
    className="marquee-star"
    width="12"
    height="12"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M8 0L9.9 6.1L16 8L9.9 9.9L8 16L6.1 9.9L0 8L6.1 6.1L8 0Z"
      fill="currentColor"
    />
  </svg>
);

export const MarqueeStrip: React.FC = () => {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marquee-strip" aria-label="Product varieties">
      <div className="marquee-track">
        {[0, 1].map((dupIdx) => (
          <div className="marquee-group" key={dupIdx} aria-hidden={dupIdx === 1}>
            {repeated.map((item, idx) => (
              <React.Fragment key={`${dupIdx}-${idx}`}>
                <span className="marquee-item">{item}</span>
                <StarIcon />
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
