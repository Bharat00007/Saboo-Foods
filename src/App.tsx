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
import { OurStoryPage } from '@/pages/OurStoryPage';
import { ProductItem, VideoReelItem } from '@/types';

const HOME_TITLE = 'Saboo Foods — The crisp side of tradition';
const HOME_DESCRIPTION =
  'Familiar flavours, carefully made. Discover Saboo Foods’ range of papads and savouries created to bring an honest, satisfying crunch to every meal.';

const STORY_TITLE = 'Our Story — Saboo Foods';
const STORY_DESCRIPTION =
  'From Saboo Kirana in 1953 to Saboo Mart in 2018 and Saboo Foods Nagpur & Just 1 More — discover the Saboo family legacy.';

function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '') || '/';
  return trimmed === '/our-story' ? '/our-story' : '/';
}

function updateDocumentMeta(path: string): void {
  const isStory = path === '/our-story';
  document.title = isStory ? STORY_TITLE : HOME_TITLE;

  let descMeta = document.querySelector<HTMLMetaElement>(
    'meta[name="description"]'
  );
  if (!descMeta) {
    descMeta = document.createElement('meta');
    descMeta.name = 'description';
    document.head.appendChild(descMeta);
  }
  descMeta.content = isStory ? STORY_DESCRIPTION : HOME_DESCRIPTION;
}

export const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );
  const [selectedReel, setSelectedReel] = useState<VideoReelItem | null>(null);
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    updateDocumentMeta(currentPath);
  }, [currentPath]);

  const navigateToHome = useCallback(
    (sectionId?: string) => {
      if (currentPath !== '/') {
        window.history.pushState(null, '', sectionId ? `/#${sectionId}` : '/');
        setCurrentPath('/');
        if (sectionId) {
          window.setTimeout(() => {
            document
              .getElementById(sectionId)
              ?.scrollIntoView({ behavior: 'smooth' });
          }, 60);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (sectionId) {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPath]
  );

  const navigateToOurStory = useCallback(() => {
    if (currentPath !== '/our-story') {
      window.history.pushState(null, '', '/our-story');
      setCurrentPath('/our-story');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath]);

  const scrollToContact = useCallback(
    (customMessage?: string) => {
      if (customMessage) {
        setPrefilledMessage(customMessage);
      }
      navigateToHome('contact');
    },
    [navigateToHome]
  );

  return (
    <div className="page-shell">
      <Header
        currentPath={currentPath}
        onNavigateHome={navigateToHome}
        onNavigateOurStory={navigateToOurStory}
        onEnquireClick={() => scrollToContact()}
      />

      <main>
        {currentPath === '/our-story' ? (
          <OurStoryPage onNavigateHome={navigateToHome} />
        ) : (
          <>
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
            <ContactFooterSection
              prefilledMessage={prefilledMessage}
              onNavigateOurStory={navigateToOurStory}
            />
          </>
        )}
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
