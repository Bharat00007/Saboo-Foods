import React from 'react';
import { MARKETPLACES } from '@/data/siteData';
import './AvailableOnSection.css';

export const AvailableOnSection: React.FC = () => {
  return (
    <section className="available-section" aria-label="Available on marketplaces">
      <div className="container">
        <h2 className="available-title">AVAILABLE ON</h2>
        <div className="available-logos">
          {MARKETPLACES.map((store) => (
            <a
              key={store.id}
              href={store.url}
              target="_blank"
              rel="noopener noreferrer"
              className="available-logo-link"
              aria-label={`Buy Saboo Foods on ${store.name}`}
            >
              <img
                src={store.logo}
                alt={store.name}
                className={`available-logo-img available-logo-${store.id}`}
                loading="lazy"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
