import React from 'react';
import { ArrowRight } from 'lucide-react';
import papadBowlImg from '@assets/4 4.png';
import katranBowlImg from '@assets/7 4.png';
import bananaBowlImg from '@assets/Gemini_Generated_Image_icbym9icbym9icby 1.png';
import './Hero.css';

export const Hero: React.FC = () => {
  return (
    <section id="top" className="hero-section">
      <div className="hero-glow-left" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow">FROM OUR KITCHEN TO YOUR TABLE</p>
          <h1 className="hero-title">
            The crisp side
            <br />
            <em className="hero-title-accent">of tradition.</em>
          </h1>
          <p className="hero-subtitle">
            Familiar flavours, carefully made. Discover Saboo Foods’ range of
            papads and savouries created to bring an honest, satisfying crunch
            to every meal.
          </p>
          <div className="hero-actions">
            <a href="#products" className="btn-coral hero-primary-btn">
              <span>Explore the range</span>
              <ArrowRight size={14} strokeWidth={2} />
            </a>
            <a href="#our-story" className="hero-secondary-link">
              Meet Saboo Foods
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Assortment of Saboo Foods papads, katran, and banana chips">
          <div className="hero-glow-right" aria-hidden="true" />
          <img
            src={papadBowlImg}
            alt="Bowl of crisp traditional papads"
            className="hero-bowl hero-bowl-papad"
          />
          <img
            src={bananaBowlImg}
            alt="Bowl of golden banana chips"
            className="hero-bowl hero-bowl-banana"
          />
          <img
            src={katranBowlImg}
            alt="Bowl of spiced katran papad strips"
            className="hero-bowl hero-bowl-katran"
          />
        </div>
      </div>
    </section>
  );
};
