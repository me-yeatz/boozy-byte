import { useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import CartCheckoutDrawer, {
  type CompletedOrder,
  type DrawerTab,
} from './components/CartCheckoutDrawer';
import CharacterSheetModal from './components/CharacterSheetModal';
import CharactersSection from './components/CharactersSection';
import ColouringEditionSection from './components/ColouringEditionSection';
import HeroSection from './components/HeroSection';
import IssuePreviewModal from './components/IssuePreviewModal';
import Navbar from './components/Navbar';
import StoreSection, { type StoreFilter } from './components/StoreSection';
import StorySection from './components/StorySection';
import VisitorBadge from './components/VisitorBadge';
import { useLanguage } from './i18n';
import { useVisitorStats } from './hooks/useVisitorStats';
import {
  CHARACTERS,
  COMIC_CATALOG,
  type CharacterProfile,
  type ComicIssue,
} from './data/comicData';

export default function App() {
  const { t } = useLanguage();
  const [catalog, setCatalog] = useState<ComicIssue[]>(COMIC_CATALOG);
  const [selectedCharacterId, setSelectedCharacterId] = useState<string>(CHARACTERS[0].id);
  const [inspectedCharacter, setInspectedCharacter] = useState<CharacterProfile | null>(null);
  const [previewIssue, setPreviewIssue] = useState<ComicIssue | null>(null);

  const [storeFilter, setStoreFilter] = useState<StoreFilter>('all');
  const [characterFilterId, setCharacterFilterId] = useState<string | null>(null);

  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerView, setDrawerView] = useState<DrawerTab>('cart');
  const [completedOrders, setCompletedOrders] = useState<CompletedOrder[]>([]);
  const { snapshot: visitorSnapshot, statsReachable } = useVisitorStats();

  // Hydrate catalog prices from authoritative server endpoint while keeping zero-latency initial render
  useEffect(() => {
    let active = true;
    fetch('/api/catalog')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.items)) return;
        setCatalog((prev) =>
          prev.map((localItem) => {
            const serverItem = data.items.find((s: { id: string }) => s.id === localItem.id);
            return serverItem ? { ...localItem, ...serverItem } : localItem;
          })
        );
      })
      .catch(() => {
        // Keep local catalog mirror if offline
      });
    return () => {
      active = false;
    };
  }, []);

  const purchasedIssueIds = new Set(
    completedOrders.flatMap((order) => order.downloads.map((d) => d.id))
  );

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCharacterAndJump = (characterId: string) => {
    setSelectedCharacterId(characterId);
    scrollToSection('characters');
  };

  const handleShopCharacter = (characterId: string) => {
    const matches = catalog.filter((item) => item.featuredCharacterIds.includes(characterId));
    const visibleMatches = matches.filter(
      (item) => storeFilter === 'all' || (item.category ?? 'comic') === storeFilter
    );
    if (visibleMatches.length === 0 && matches[0]) {
      setStoreFilter(matches[0].category ?? 'comic');
    }
    setCharacterFilterId(characterId);
    scrollToSection('store');
  };

  const handleAddToCart = (issueId: string) => {
    if (purchasedIssueIds.has(issueId)) {
      setDrawerView('vault');
      setDrawerOpen(true);
      return;
    }
    setCartQuantities((prev) => ({
      ...prev,
      [issueId]: 1,
    }));
    setDrawerView('cart');
    setDrawerOpen(true);
  };

  const handlePurchaseIssue = (issueId: string) => {
    if (purchasedIssueIds.has(issueId)) {
      setDrawerView('vault');
      setDrawerOpen(true);
      return;
    }
    setCartQuantities((prev) => ({
      ...prev,
      [issueId]: 1,
    }));
    setDrawerView('checkout');
    setDrawerOpen(true);
  };

  const handleRemoveItem = (issueId: string) => {
    setCartQuantities((prev) => {
      const copy = { ...prev };
      delete copy[issueId];
      return copy;
    });
  };

  const handleDownloadUsed = (orderId: string, itemId: string) => {
    setCompletedOrders((prev) =>
      prev.map((order) =>
        order.orderId !== orderId
          ? order
          : {
              ...order,
              downloads: order.downloads.map((item) =>
                item.id === itemId
                  ? { ...item, downloadsRemaining: Math.max(0, item.downloadsRemaining - 1) }
                  : item
              ),
            }
      )
    );
  };

  const totalCartItems = Object.values(cartQuantities).reduce((sum, q) => sum + q, 0);

  return (
    <div className="min-h-screen bg-transparent text-[#eef3ff]">
      <Navbar
        cartCount={totalCartItems}
        hasDownloads={completedOrders.length > 0}
        todayViews={visitorSnapshot?.todayViews ?? null}
        onOpenCart={() => {
          setDrawerView(totalCartItems === 0 && completedOrders.length > 0 ? 'vault' : 'cart');
          setDrawerOpen(true);
        }}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroSection
          onShopClick={() => scrollToSection('store')}
          onCharactersClick={() => scrollToSection('characters')}
          onSelectCharacter={handleSelectCharacterAndJump}
        />

        <StorySection
          onSelectCharacter={handleSelectCharacterAndJump}
          onShopIssue={() => scrollToSection('store')}
        />

        <CharactersSection
          selectedId={selectedCharacterId}
          onSelectCharacter={setSelectedCharacterId}
          onInspectSheet={setInspectedCharacter}
          onShopCharacter={handleShopCharacter}
        />

        <StoreSection
          catalog={catalog}
          filter={storeFilter}
          characterFilterId={characterFilterId}
          cartQuantities={cartQuantities}
          purchasedIssueIds={purchasedIssueIds}
          completedOrdersCount={completedOrders.length}
          onChangeFilter={setStoreFilter}
          onClearCharacterFilter={() => setCharacterFilterId(null)}
          onAddToCart={handleAddToCart}
          onPurchaseIssue={handlePurchaseIssue}
          onPreviewIssue={setPreviewIssue}
          onOpenVault={() => {
            setDrawerView('vault');
            setDrawerOpen(true);
          }}
        />

        <ColouringEditionSection
          onShopIssue={() => {
            setStoreFilter('colouring');
            setCharacterFilterId(null);
            scrollToSection('store');
          }}
        />

        <AboutSection onOpenStore={() => scrollToSection('store')} />
      </main>
      <footer className="relative mt-4 overflow-hidden border-t border-white/10 bg-[#05080f]/80">
        <div className="gradient-line absolute inset-x-0 top-0" />
        <div className="comic-halftone pointer-events-none absolute inset-0 opacity-[0.08]" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-display text-lg font-extrabold tracking-tight text-white">
              Boozy <span className="text-gradient">&amp;</span>{' '}
              <span className="text-[#8bf03c]">Byte</span>
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-slate-400">
              Independent Digital Comic Press · Volume 1 PDF Editions &amp; Character Lore Archive
            </p>
            <p className="mt-4 text-[11px] text-slate-500">
              © {new Date().getFullYear()} yeatz studio. All spirits reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="transition-colors hover:text-[#22e1ff]"
            >
              {t('nav.home')}
            </a>
            <a
              href="#story"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('story');
              }}
              className="transition-colors hover:text-[#22e1ff]"
            >
              {t('nav.story')}
            </a>
            <a
              href="#characters"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('characters');
              }}
              className="transition-colors hover:text-[#22e1ff]"
            >
              {t('nav.characters')}
            </a>
            <a
              href="#store"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('store');
              }}
              className="transition-colors hover:text-[#22e1ff]"
            >
              {t('nav.store')}
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('about');
              }}
              className="transition-colors hover:text-[#22e1ff]"
            >
              {t('nav.about')}
            </a>
          </div>
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <VisitorBadge snapshot={visitorSnapshot} statsReachable={statsReachable} />
        </div>
      </footer>

      <CharacterSheetModal
        character={inspectedCharacter}
        onClose={() => setInspectedCharacter(null)}
      />

      <IssuePreviewModal
        issue={previewIssue}
        isPurchased={previewIssue ? purchasedIssueIds.has(previewIssue.id) : false}
        isInCart={previewIssue ? (cartQuantities[previewIssue.id] || 0) > 0 : false}
        onClose={() => setPreviewIssue(null)}
        onPurchase={handlePurchaseIssue}
        onOpenVault={() => {
          setDrawerView('vault');
          setDrawerOpen(true);
        }}
      />

      <CartCheckoutDrawer
        open={drawerOpen}
        initialView={drawerView}
        catalog={catalog}
        cartQuantities={cartQuantities}
        completedOrders={completedOrders}
        onClose={() => setDrawerOpen(false)}
        onRemoveItem={handleRemoveItem}
        onOrderComplete={(order) => setCompletedOrders((prev) => [order, ...prev])}
        onDownloadUsed={handleDownloadUsed}
        onClearCart={() => setCartQuantities({})}
      />
    </div>
  );
}
