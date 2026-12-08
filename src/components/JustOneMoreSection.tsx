import React from 'react';
import { JUST_ONE_MORE_PRODUCTS } from '@/data/siteData';
import './JustOneMoreSection.css';

interface JustOneMoreSectionProps {
  onSelectChip?: (name: string) => void;
}

export const JustOneMoreSection: React.FC<JustOneMoreSectionProps> = ({
  onSelectChip,
}) => {
  return (
    <section className="just1more-section">
      <div className="container">
        <div className="just1more-header">
          <h2 className="just1more-title">JUST1MORE</h2>
          <p className="just1more-subtitle">by Saboo Foods</p>
        </div>

        <div className="just1more-grid">
          {JUST_ONE_MORE_PRODUCTS.map((item) => (
            <article
              key={item.id}
              className="just1more-card"
              onClick={() => onSelectChip?.(item.name)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectChip?.(item.name);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Enquire about ${item.name}`}
            >
              <div className="just1more-card-media">
                <img
                  src={item.image}
                  alt={item.name}
                  className="just1more-card-img"
                  loading="lazy"
                />
              </div>
              <h3 className="just1more-card-title">{item.name}</h3>
              <p className="just1more-card-desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
