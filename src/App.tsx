import React, { useCallback, useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { MarqueeStrip } from '@/components/MarqueeStrip';
import { CollectionSection } from '@/components/CollectionSection';
import { JustOneMoreSection } from '@/components/JustOneMoreSection';
import { AvailableOnSection } from '@/components/AvailableOnSection';
import { SabooWaySection } from '@/components/SabooWaySection';
import { VideoReelsSection } from '@/components/VideoReelsSection';
import { WhySabooSection } from '@/components/WhySabooSection';
import { ContactFooterSection } from '@/components/ContactFooterSection';
import { ProductModal, ReelModal } from '@/components/Modal';
import { ComingSoonPage } from '@/pages/ComingSoonPage';
import {
  isSiteLive,
  launchConfig as initialLaunchConfig,
  LaunchConfig,
} from '@/config/launchConfig';
import { ProductItem, VideoReelItem } from '@/types';

interface LaunchStatusResponse {
  isLive: boolean;
  comingSoonEnabled: boolean;
  launchDateTime: string | null;
  timezone: 'Asia/Kolkata';
  serverNow: number;
}

const LIVE_TITLE = 'Saboo Foods — The crisp side of tradition';
const COMING_SOON_TITLE = 'Saboo Foods — Coming Soon';

function updateSeoMeta(live: boolean): void {
  document.title = live ? LIVE_TITLE : COMING_SOON_TITLE;

  let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (!live) {
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.name = 'robots';
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = 'noindex, nofollow';
  } else if (robotsMeta) {
    robotsMeta.content = 'index, follow';
  }
}

export const App: React.FC = () => {
  const [config, setConfig] = useState<LaunchConfig>(initialLaunchConfig);
  const [serverOffsetMs, setServerOffsetMs] = useState<number>(0);
  const [isLive, setIsLive] = useState<boolean>(() =>
    isSiteLive(Date.now(), initialLaunchConfig)
  );

  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedReel, setSelectedReel] = useState<VideoReelItem | null>(null);
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');

  const syncLaunchStatus = useCallback(async () => {
    try {
      const response = await fetch('/api/launch-status', {
        cache: 'no-store',
      });
      if (!response.ok) return;
      const data = (await response.json()) as LaunchStatusResponse;
      const offset = data.serverNow - Date.now();
      setServerOffsetMs(offset);
      setConfig({
        comingSoonEnabled: data.comingSoonEnabled,
        launchDateTime: data.launchDateTime,
        timezone: data.timezone || 'Asia/Kolkata',
      });
      setIsLive(data.isLive);
    } catch {
      // Fallback to local config evaluation if status endpoint is temporarily unreachable
      setIsLive(isSiteLive(Date.now() + serverOffsetMs, config));
    }
  }, [config, serverOffsetMs]);

  useEffect(() => {
    void syncLaunchStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    updateSeoMeta(isLive);
    if (isLive && window.location.pathname !== '/') {
      window.history.replaceState(null, '', '/');
    }
  }, [isLive]);

  const handleCountdownComplete = useCallback(() => {
    void syncLaunchStatus();
    if (isSiteLive(Date.now() + serverOffsetMs, config)) {
      setIsLive(true);
      if (window.location.pathname !== '/') {
        window.history.replaceState(null, '', '/');
      }
    }
  }, [config, serverOffsetMs, syncLaunchStatus]);

  const scrollToContact = (customMessage?: string) => {
    if (customMessage) {
      setPrefilledMessage(customMessage);
    }
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!isLive) {
    return (
      <ComingSoonPage
        config={config}
        serverOffsetMs={serverOffsetMs}
        onCountdownComplete={handleCountdownComplete}
      />
    );
  }

  return (
    <div className="page-shell">
      <Header onEnquireClick={() => scrollToContact()} />

      <main>
        <Hero />
        <MarqueeStrip />
        <CollectionSection onSelectProduct={setSelectedProduct} />
        <JustOneMoreSection
          onSelectChip={(name) =>
            scrollToContact(`I would like to enquire about ${name}.`)
          }
        />
        <AvailableOnSection />
        <SabooWaySection onTalkToTeam={() => scrollToContact()} />
        <VideoReelsSection onSelectReel={setSelectedReel} />
        <WhySabooSection />
        <ContactFooterSection prefilledMessage={prefilledMessage} />
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onEnquire={(productName) =>
          scrollToContact(`I would like to enquire about ${productName}.`)
        }
      />

      <ReelModal
        reel={selectedReel}
        onClose={() => setSelectedReel(null)}
      />
    </div>
  );
};

export default App;
