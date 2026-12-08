import React, { useState } from 'react';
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
import { ProductItem, VideoReelItem } from '@/types';

export const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedReel, setSelectedReel] = useState<VideoReelItem | null>(null);
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');

  const scrollToContact = (customMessage?: string) => {
    if (customMessage) {
      setPrefilledMessage(customMessage);
    }
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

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
