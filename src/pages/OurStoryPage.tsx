import React from 'react';
import { ArrowRight } from 'lucide-react';
import emblemImg from '@assets/1 4.png';
import wordmarkImg from '@assets/2 4.png';
import papadBowlImg from '@assets/4 4.png';
import moongGarlicImg from '@assets/4 5.png';
import moongSpecialImg from '@assets/5 5.png';
import keralaChipsImg from '@/assets/extracted/just1more-kerala.png';
import masalaChipsImg from '@/assets/extracted/just1more-masala.png';
import saltedChipsImg from '@/assets/extracted/just1more-salted.png';
import './OurStoryPage.css';

interface OurStoryPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

export const OurStoryPage: React.FC<OurStoryPageProps> = ({ onNavigateHome }) => {
  return (
    <div className="story-page">
      {/* 1. Hero Section */}
      <section className="story-hero">
        <div className="container story-hero-grid">
          <div className="story-hero-content">
            <p className="eyebrow">OUR STORY</p>
            <h1 className="story-hero-title">
              A Legacy of Trust.{' '}
              <span className="story-title-accent">A Passion for Taste.</span>{' '}
              A Vision for Tomorrow.
            </h1>
            <p className="story-hero-lead">
              Our journey began in 1953 in Paratwada, Maharashtra, when our
              great-grandfather established Saboo Kirana, laying the foundation
              of a family business built on trust, quality, and customer
              relationships.
            </p>
          </div>

          <div className="story-hero-visual">
            <div className="story-hero-frame">
              <img
                src={papadBowlImg}
                alt="Traditional Saboo Foods papad bowl"
                className="story-hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Journey Timeline */}
      <section className="story-journey">
        <div className="container">
          <div className="story-section-head">
            <p className="eyebrow">OUR JOURNEY</p>
            <h2 className="story-section-title">
              From a traditional kirana store to packaged Indian snacks.
            </h2>
          </div>

          <div className="story-timeline">
            <article className="timeline-card">
              <span className="timeline-year">1953</span>
              <h3 className="timeline-heading">Saboo Kirana, Paratwada</h3>
              <p className="timeline-text">
                Our journey began in 1953 in Paratwada, Maharashtra, when our
                great-grandfather established Saboo Kirana, laying the
                foundation of a family business built on trust, quality, and
                customer relationships.
              </p>
            </article>

            <article className="timeline-card">
              <span className="timeline-year">2018</span>
              <h3 className="timeline-heading">Saboo Mart</h3>
              <p className="timeline-text">
                Carrying this legacy forward, the family expanded its business
                journey in 2018 with Saboo Mart, our second venture, which went
                on to become our leading retail business.
              </p>
            </article>

            <article className="timeline-card">
              <span className="timeline-year">EXPANSION</span>
              <h3 className="timeline-heading">Food Packaging &amp; Manufacturing</h3>
              <p className="timeline-text">
                But our vision was always bigger than wholesale and retail. We
                wanted to take our understanding of traditional Indian tastes
                beyond the shop shelves and bring them directly into
                people&apos;s homes. This vision inspired our journey into food
                packaging and manufacturing.
              </p>
            </article>
          </div>

          <div className="story-journey-callout">
            <p className="story-callout-text">
              We began with papad, celebrating the authentic flavours and
              traditions that have been part of Indian households for
              generations. Encouraged by its success, we took our next step into
              the ready-to-eat snacks category with Just 1 More, introducing
              delicious and crispy banana chips.
            </p>
          </div>
        </div>
      </section>

      {/* 3. A New Generation. A New Vision. */}
      <section className="story-generation">
        <div className="container story-generation-grid">
          <div className="story-generation-left">
            <p className="eyebrow story-eyebrow-light">NEXT CHAPTER</p>
            <h2 className="story-generation-title">
              A New Generation.
              <br />
              <span className="story-generation-muted">A New Vision.</span>
            </h2>
            <div className="story-founder-badge">
              <span className="founder-label">FOUNDER</span>
              <p className="founder-name">Mr. Yogesh Saboo</p>
              <p className="founder-meta">Nagpur, Maharashtra</p>
            </div>
          </div>

          <div className="story-generation-right">
            <p className="story-gen-para">
              Taking this family legacy into a new era is Mr. Yogesh Saboo, a
              22-year-old entrepreneur who started his journey from Nagpur,
              Maharashtra.
            </p>
            <p className="story-gen-para">
              With the vision and determination to build something of his own
              while honouring his family&apos;s entrepreneurial heritage, Yogesh
              founded Saboo Foods Nagpur and Just 1 More.
            </p>
            <p className="story-gen-para">
              His vision combines the trust of a business legacy built over
              decades with the ambition, innovation, and energy of a new
              generation.
            </p>
            <p className="story-gen-para">
              Today, the journey continues — from a traditional kirana store to
              retail leadership, and from wholesale and retail to food
              manufacturing and packaged snacks.
            </p>
            <p className="story-gen-highlight">
              We believe that great taste never goes out of tradition; it simply
              finds new ways to reach people.
            </p>
            <p className="story-gen-beginning">And this is just the beginning.</p>
          </div>
        </div>
      </section>

      {/* 4. Our Brands, Our Promise */}
      <section className="story-brands">
        <div className="container">
          <div className="story-brands-head">
            <p className="eyebrow">OUR BRANDS, OUR PROMISE</p>
            <h2 className="story-section-title">Two brands. One shared promise.</h2>
          </div>

          <div className="story-brands-grid">
            <article className="brand-promise-card">
              <div className="brand-card-top">
                <div className="brand-logo-row">
                  <img
                    src={emblemImg}
                    alt="Saboo Foods Nagpur emblem"
                    className="brand-emblem"
                  />
                  <img
                    src={wordmarkImg}
                    alt="Saboo Foods Nagpur"
                    className="brand-wordmark"
                  />
                </div>
                <h3 className="brand-card-title">Saboo Foods Nagpur</h3>
                <p className="brand-card-tagline">The Sign of Traditional Taste.</p>
                <p className="brand-card-desc">
                  Rooted in authentic flavours and traditional food values,
                  Saboo Foods brings the taste of tradition to modern
                  households.
                </p>
              </div>
              <div className="brand-card-showcase">
                <img
                  src={moongGarlicImg}
                  alt="Saboo Moong Garlic Papad"
                  className="brand-product-thumb"
                  loading="lazy"
                />
                <img
                  src={moongSpecialImg}
                  alt="Saboo Moong Special Papad"
                  className="brand-product-thumb"
                  loading="lazy"
                />
              </div>
            </article>

            <article className="brand-promise-card brand-promise-card-cream">
              <div className="brand-card-top">
                <div className="brand-j1m-badge">JUST1MORE</div>
                <h3 className="brand-card-title">Just 1 More</h3>
                <p className="brand-card-tagline">The Crisp Side of Tradition.</p>
                <p className="brand-card-desc">
                  Created for those irresistible moments when one bite is never
                  enough. Just 1 More brings the joy of crispy, delicious
                  snacking to every occasion.
                </p>
              </div>
              <div className="brand-card-showcase">
                <img
                  src={keralaChipsImg}
                  alt="Just 1 More Kerala Banana Chips"
                  className="brand-product-thumb"
                  loading="lazy"
                />
                <img
                  src={masalaChipsImg}
                  alt="Just 1 More Masala Banana Chips"
                  className="brand-product-thumb"
                  loading="lazy"
                />
                <img
                  src={saltedChipsImg}
                  alt="Just 1 More Salted Banana Chips"
                  className="brand-product-thumb"
                  loading="lazy"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Closing Section */}
      <section className="story-closing">
        <div className="container story-closing-inner">
          <p className="story-closing-statement">
            From a small beginning in 1953 to a new vision born in Nagpur, the
            Saboo journey continues — with tradition in our roots and innovation
            in our future.
          </p>
          <div className="story-closing-actions">
            <button
              type="button"
              className="btn-coral"
              onClick={() => onNavigateHome('products')}
            >
              <span>Explore our products</span>
              <ArrowRight size={14} strokeWidth={2} />
            </button>
            <button
              type="button"
              className="story-secondary-btn"
              onClick={() => onNavigateHome()}
            >
              Return to homepage
            </button>
          </div>
        </div>

        <div className="container">
          <footer className="site-footer story-footer">
            <p className="footer-copy">© 2026 Saboo Foods. All rights reserved.</p>
            <nav className="footer-nav" aria-label="Footer navigation">
              <a
                href="/#products"
                className="footer-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome('products');
                }}
              >
                Products
              </a>
              <a
                href="/our-story"
                className="footer-link"
                aria-current="page"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Our story
              </a>
              <a
                href="/#contact"
                className="footer-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome('contact');
                }}
              >
                Contact
              </a>
            </nav>
          </footer>
        </div>
      </section>
    </div>
  );
};
