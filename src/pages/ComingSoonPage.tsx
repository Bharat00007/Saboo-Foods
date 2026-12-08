import React, { useEffect, useMemo, useState } from 'react';
import emblemImg from '@assets/1 4.png';
import wordmarkImg from '@assets/2 4.png';
import papadBowlImg from '@assets/4 4.png';
import katranBowlImg from '@assets/7 4.png';
import bananaBowlImg from '@assets/Gemini_Generated_Image_icbym9icbym9icby 1.png';
import {
  formatLaunchDateIST,
  getCountdownParts,
  LaunchConfig,
  parseLaunchTimestamp,
} from '@/config/launchConfig';
import './ComingSoonPage.css';

interface ComingSoonPageProps {
  config: LaunchConfig;
  serverOffsetMs: number;
  onCountdownComplete: () => void;
}

function padTwo(num: number): string {
  return String(num).padStart(2, '0');
}

export const ComingSoonPage: React.FC<ComingSoonPageProps> = ({
  config,
  serverOffsetMs,
  onCountdownComplete,
}) => {
  const targetMs = useMemo(() => parseLaunchTimestamp(config), [config]);
  const [nowMs, setNowMs] = useState<number>(() => Date.now() + serverOffsetMs);

  useEffect(() => {
    setNowMs(Date.now() + serverOffsetMs);
  }, [serverOffsetMs]);

  useEffect(() => {
    if (targetMs === null) {
      return;
    }

    const tick = () => {
      const current = Date.now() + serverOffsetMs;
      setNowMs(current);
      if (current >= targetMs) {
        onCountdownComplete();
      }
    };

    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs, serverOffsetMs, onCountdownComplete]);

  const countdown = useMemo(() => {
    if (targetMs === null) {
      return null;
    }
    return getCountdownParts(targetMs, nowMs);
  }, [targetMs, nowMs]);

  const formattedTargetDate = useMemo(() => {
    if (targetMs === null) {
      return null;
    }
    return formatLaunchDateIST(targetMs, config.timezone);
  }, [targetMs, config.timezone]);

  return (
    <div className="cs-shell">
      <div className="cs-glow cs-glow-left" aria-hidden="true" />
      <div className="cs-glow cs-glow-right" aria-hidden="true" />

      <header className="cs-header">
        <div className="cs-brand">
          <img src={emblemImg} alt="Saboo Foods emblem" className="cs-emblem" />
          <span className="cs-wordmark-wrap">
            <img src={wordmarkImg} alt="Saboo Foods" className="cs-wordmark" />
          </span>
        </div>
        <span className="cs-brand-pill">SABOO FOODS</span>
      </header>

      <main className="cs-main">
        <div className="cs-card">
          <p className="cs-location-eyebrow">
            Rooted in Nagpur. Made for snack lovers everywhere.
          </p>

          <h1 className="cs-heading">
            Something Delicious
            <br />
            <em className="cs-heading-accent">Is Coming!</em>
          </h1>

          <p className="cs-supporting-text">
            We&apos;ve been working behind the scenes to bring you something
            special. A new snacking experience, crafted with passion and made to
            bring a little more joy to your everyday moments.
          </p>

          <div className="cs-timer-section" aria-live="polite">
            {countdown ? (
              <>
                <div className="cs-countdown-grid" role="timer" aria-label="Launch countdown">
                  <div className="cs-unit-box">
                    <span className="cs-unit-value">{padTwo(countdown.days)}</span>
                    <span className="cs-unit-label">DAYS</span>
                  </div>
                  <span className="cs-colon" aria-hidden="true">:</span>
                  <div className="cs-unit-box">
                    <span className="cs-unit-value">{padTwo(countdown.hours)}</span>
                    <span className="cs-unit-label">HOURS</span>
                  </div>
                  <span className="cs-colon" aria-hidden="true">:</span>
                  <div className="cs-unit-box">
                    <span className="cs-unit-value">{padTwo(countdown.minutes)}</span>
                    <span className="cs-unit-label">MINUTES</span>
                  </div>
                  <span className="cs-colon" aria-hidden="true">:</span>
                  <div className="cs-unit-box">
                    <span className="cs-unit-value">{padTwo(countdown.seconds)}</span>
                    <span className="cs-unit-label">SECONDS</span>
                  </div>
                </div>
                {formattedTargetDate && (
                  <p className="cs-launch-meta">
                    Launching on {formattedTargetDate} IST
                  </p>
                )}
              </>
            ) : (
              <div className="cs-approaching-box">
                <span className="cs-approaching-dot" aria-hidden="true" />
                <span className="cs-approaching-text">
                  OUR BIG DAY IS APPROACHING
                </span>
              </div>
            )}
          </div>

          <p className="cs-launch-message">Get ready. We&apos;re almost there!</p>

          <div className="cs-bowls-showcase" aria-hidden="true">
            <img src={bananaBowlImg} alt="" className="cs-bowl cs-bowl-left" />
            <img src={papadBowlImg} alt="" className="cs-bowl cs-bowl-center" />
            <img src={katranBowlImg} alt="" className="cs-bowl cs-bowl-right" />
          </div>
        </div>
      </main>

      <footer className="cs-footer">
        <p className="cs-footer-copy">© 2026 Saboo Foods. All rights reserved.</p>
      </footer>
    </div>
  );
};
