import React from 'react';
import { WHY_SABOO_BENEFITS } from '@/data/siteData';
import './WhySabooSection.css';

export const WhySabooSection: React.FC = () => {
  return (
    <section id="why-saboo" className="whysaboo-section">
      <div className="container">
        <div className="whysaboo-top">
          <p className="eyebrow whysaboo-eyebrow">WHY SABOO FOODS</p>
          <h2 className="whysaboo-title">
            <span className="whysaboo-title-white">Simple ingredients.</span>
            <br />
            <span className="whysaboo-title-muted">
              Big, familiar
              <br />
              flavour.
            </span>
          </h2>
        </div>

        <div className="whysaboo-grid">
          {WHY_SABOO_BENEFITS.map((item) => (
            <div key={item.number} className="whysaboo-item">
              <span className="whysaboo-number">{item.number}</span>
              <h3 className="whysaboo-item-title">{item.title}</h3>
              <p className="whysaboo-item-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
