import React from 'react';
import { ArrowRight } from 'lucide-react';
import papadBowlImg from '@assets/4 4.png';
import './SabooWaySection.css';

interface SabooWaySectionProps {
  onTalkToTeam: () => void;
}

export const SabooWaySection: React.FC<SabooWaySectionProps> = ({
  onTalkToTeam,
}) => {
  return (
    <section id="our-story" className="sabooway-section">
      <div className="container sabooway-grid">
        <div className="sabooway-visual-card">
          <div className="sabooway-diamond-bg" aria-hidden="true" />
          <div className="sabooway-inner-frame">
            <img
              src={papadBowlImg}
              alt="Bowl of crisp Saboo Foods papads"
              className="sabooway-papad-img"
              loading="lazy"
            />
          </div>
          <div className="sabooway-caption-badge">
            <span>A little crunch</span>
            <br />
            <span>goes a long way.</span>
          </div>
        </div>

        <div className="sabooway-content">
          <p className="eyebrow">THE SABOO WAY</p>
          <h2 className="sabooway-title">
            Rooted in
            <br />
            flavour.
            <br />
            Made to be
            <br />
            shared.
          </h2>
          <p className="sabooway-text">
            Saboo Foods celebrates the flavours people grow up with. Our range is
            inspired by the papads served at busy family lunches, festive
            gatherings, and the everyday meals that feel like home.
          </p>
          <p className="sabooway-text">
            We keep the focus where it belongs: familiar recipes, carefully
            selected ingredients, and that unmistakable crisp texture.
          </p>
          <button
            type="button"
            className="sabooway-outline-btn"
            onClick={onTalkToTeam}
          >
            <span>Talk to our team</span>
            <ArrowRight size={14} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </section>
  );
};
