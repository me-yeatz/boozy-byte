import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  Clock,
  Download,
  Plus,
  ShoppingBag,
  X,
  ZoomIn,
} from 'lucide-react';
import { CHARACTERS, formatPrice, getIssueAvailability, type ComicIssue } from '../data/comicData';
import { useLanguage } from '../i18n';
import SynopsisDropdown from './SynopsisDropdown';
import StripeBuyButton from './StripeBuyButton';

export type StoreFilter = 'all' | 'comic' | 'colouring';

interface StoreSectionProps {
  catalog: ComicIssue[];
  filter: StoreFilter;
  characterFilterId: string | null;
  cartQuantities: Record<string, number>;
  purchasedIssueIds: Set<string>;
  completedOrdersCount: number;
  onChangeFilter: (next: StoreFilter) => void;
  onClearCharacterFilter: () => void;
  onAddToCart: (issueId: string) => void;
  onPurchaseIssue: (issueId: string) => void;
  onPreviewIssue: (issue: ComicIssue) => void;
  onOpenVault: () => void;
}

export default function StoreSection({
  catalog,
  filter,
  characterFilterId,
  cartQuantities,
  purchasedIssueIds,
  completedOrdersCount,
  onChangeFilter,
  onClearCharacterFilter,
  onAddToCart,
  onPurchaseIssue,
  onPreviewIssue,
  onOpenVault,
}: StoreSectionProps) {
  const { t, language } = useLanguage();
  const [zoomIssue, setZoomIssue] = useState<ComicIssue | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const filterMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!filterOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (filterMenuRef.current && !filterMenuRef.current.contains(event.target as Node)) {
        setFilterOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFilterOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [filterOpen]);

  const filterOptions = [
    { id: 'all' as const, label: t('store.showAll') },
    { id: 'comic' as const, label: t('store.catComic') },
    { id: 'colouring' as const, label: t('store.catColouring') },
  ];
  const activeFilterLabel =
    filterOptions.find((option) => option.id === filter)?.label ?? filterOptions[0].label;

  useEffect(() => {
    if (!zoomIssue) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setZoomIssue(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zoomIssue]);

  const activeFilterCharacter = characterFilterId
    ? CHARACTERS.find((c) => c.id === characterFilterId)
    : null;

  const zoomCover = zoomIssue
    ? zoomIssue.coverImage ||
      CHARACTERS.find((c) => c.id === zoomIssue.coverCharacterId)?.sheetImage ||
      CHARACTERS[0].sheetImage
    : null;

  const filteredIssues = catalog.filter((item) => {
    if (characterFilterId && !item.featuredCharacterIds.includes(characterFilterId)) return false;
    if (filter === 'all') return true;
    return (item.category ?? 'comic') === filter;
  });

  return (
    <>
      {/* How to Purchase — collapsible dropdown above the store catalog */}
      <section className="border-b border-white/10 bg-[#080d17]/60 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <details className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm">
            <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 transition-colors hover:bg-white/[0.03] sm:px-6">
              <div className="min-w-0">
                <span className="eyebrow eyebrow--lime">{t('store.howTo')}</span>
                <p className="mt-1.5 font-display text-lg font-extrabold text-white sm:text-xl">
                  {t('store.howToTitle')}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-200 transition-transform duration-200 group-open:rotate-180"
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </summary>

            <div className="border-t border-white/10 px-5 py-6 sm:px-6">
              <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <li className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#22e1ff]/15 font-mono text-xs font-bold text-[#22e1ff]">
                    1
                  </span>
                  <p className="mt-3 text-sm font-bold text-white">{t('store.stepPreview')}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {t('store.stepPreviewBody')}
                  </p>
                </li>
                <li className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#8bf03c]/15 font-mono text-xs font-bold text-[#8bf03c]">
                    2
                  </span>
                  <p className="mt-3 text-sm font-bold text-white">{t('store.stepCheckout')}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {t('store.stepCheckoutBody')}
                  </p>
                </li>
                <li className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#ff5c9d]/15 font-mono text-xs font-bold text-[#ff5c9d]">
                    3
                  </span>
                  <p className="mt-3 text-sm font-bold text-white">{t('store.stepDownload')}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {t('store.stepDownloadBody')}
                  </p>
                </li>
              </ol>

              <p className="mt-5 text-xs leading-relaxed text-slate-400">
                {t('store.comingSoonNote', { comingSoon: t('store.comingUpSoon') })}
              </p>
            </div>
          </details>
        </div>
      </section>

      <section id="store" className="section-alt border-b-0 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow eyebrow--lime">{t('store.eyebrow')}</span>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold tracking-tight text-white">
              {t('store.title')}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {t('store.body')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Themed category dropdown: All / Comic Online / Colouring Edition */}
            <div ref={filterMenuRef} className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={filterOpen}
                aria-label={t('store.category')}
                onClick={() => setFilterOpen((open) => !open)}
                className="inline-flex min-h-[42px] w-full min-w-[220px] items-center justify-between gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-bold text-white shadow-[0_10px_30px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-colors hover:border-[#22e1ff]/60 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22e1ff] cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-[#22e1ff] shadow-[0_0_10px_2px_rgba(34,225,255,0.6)]"
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap">{activeFilterLabel}</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#22e1ff] transition-transform duration-200 ${
                    filterOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {filterOpen && (
                <div
                  role="listbox"
                  aria-label={t('store.category')}
                  className="absolute right-0 z-40 mt-2 w-64 overflow-hidden rounded-2xl border border-white/10 bg-[#080d17]/95 p-1.5 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.95)] backdrop-blur-xl"
                >
                  {filterOptions.map((option) => {
                    const isActive = filter === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onClick={() => {
                          onChangeFilter(option.id);
                          setFilterOpen(false);
                        }}
                        className={`flex min-h-[42px] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2 text-left text-xs font-bold transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-gradient-to-r from-[#22e1ff] to-[#16b6ff] text-[#04121a] shadow-[0_8px_20px_-10px_rgba(34,225,255,0.9)]'
                            : 'text-slate-200 hover:bg-white/[0.06] hover:text-white'
                        }`}
                      >
                        <span className="whitespace-nowrap">{option.label}</span>
                        {isActive && (
                          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {completedOrdersCount > 0 && (
              <button
                type="button"
                onClick={onOpenVault}
                className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#8bf03c]/50 bg-[#8bf03c]/10 px-4 py-2 text-xs font-bold text-[#8bf03c] transition-colors hover:bg-[#8bf03c]/20 cursor-pointer"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Download Vault ({completedOrdersCount})</span>
              </button>
            )}
          </div>
        </div>

        {activeFilterCharacter && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs">
            <span className="text-slate-300">
              Showing PDF editions featuring{' '}
              <strong className="text-white">{activeFilterCharacter.name}</strong> (
              {activeFilterCharacter.title})
            </span>
            <button
              type="button"
              onClick={onClearCharacterFilter}
              className="font-semibold text-[#22e1ff] hover:underline cursor-pointer"
            >
              Show All Issues
            </button>
          </div>
        )}

        {/* Store Catalog Grid */}
        {filteredIssues.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-16 text-center">
            <p className="font-display text-lg font-bold text-white">
              {t('store.noMatchTitle')}
            </p>
            <p className="mt-1 text-xs text-slate-400">{t('store.noMatchBody')}</p>
            <button
              type="button"
              onClick={() => {
                onChangeFilter('all');
                onClearCharacterFilter();
              }}
              className="comic-cta-cyan mt-5 inline-flex min-h-[40px] items-center rounded-lg px-4 py-2 text-xs font-bold cursor-pointer"
            >
              {t('store.showAll')}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredIssues.map((issue) => {
              const coverChar =
                CHARACTERS.find((c) => c.id === issue.coverCharacterId) || CHARACTERS[0];
              const coverSrc = issue.coverImage || coverChar.sheetImage;
              const coverAlt = issue.coverImage
                ? `${issue.title} — ${issue.subtitle} cover`
                : `${issue.title} featuring ${coverChar.name}`;
              const inCart = (cartQuantities[issue.id] || 0) > 0;
              const isPurchased = purchasedIssueIds.has(issue.id);
              const isFree = Boolean(issue.isFree) || issue.priceCents === 0;
              const isAvailable = getIssueAvailability(issue) === 'available';
              const featuredNames = issue.featuredCharacterIds
                .map((id) => CHARACTERS.find((c) => c.id === id)?.name)
                .filter(Boolean)
                .join(', ');
              const freeReviewPages = issue.previewPages
                ? Math.min(
                    2,
                    issue.previewFreePages ??
                      issue.previewPages.filter((page) => !page.locked).length
                  )
                : 0;
              const localizedSynopsis =
                language === 'ms' && issue.synopsisMs ? issue.synopsisMs : issue.synopsis;
              const hasLongSynopsis =
                localizedSynopsis.includes('\n') || localizedSynopsis.length > 240;

              return (
                <article
                  key={issue.id}
                  className="comic-panel comic-panel-interactive flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Cover Visual Frame */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#070b12]">
                      <button
                        type="button"
                        onClick={() => setZoomIssue(issue)}
                        aria-label={`${t('store.zoomCover')}: ${issue.title}`}
                        className="group absolute inset-0 block h-full w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00D4FF]"
                      >
                        <img
                          src={coverSrc}
                          alt={coverAlt}
                          referrerPolicy="no-referrer"
                          className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-105 ${
                            issue.category === 'colouring'
                              ? 'bg-[#0a0f18] object-contain'
                              : 'object-cover object-top'
                          }`}
                        />
                      </button>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B12] via-[#070B12]/35 to-transparent" />
                      <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] uppercase shadow-[0_6px_18px_rgba(0,0,0,0.35)] backdrop-blur-sm ${
                            isAvailable
                              ? 'border-[#4ADE00]/60 bg-[#07140C]/85 text-[#4ADE00]'
                              : 'border-[#FFB020]/60 bg-[#1A1205]/85 text-[#FFB020]'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${isAvailable ? 'bg-[#4ADE00]' : 'bg-[#FFB020]'}`}
                            aria-hidden="true"
                          />
                          {isAvailable ? t('store.nowAvailable') : t('store.comingUpSoon')}
                        </span>
                        {isFree && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8bf03c]/70 bg-[#8bf03c] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#06140a] uppercase shadow-[0_6px_18px_rgba(0,0,0,0.35)]">
                            {t('store.free')}
                          </span>
                        )}
                        {!isFree && Boolean(issue.originalPriceCents) && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff5c9d]/70 bg-[#ff5c9d] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#1b0511] uppercase shadow-[0_6px_18px_rgba(0,0,0,0.35)]">
                            {t('store.sale')}
                          </span>
                        )}
                      </div>
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                        <div>
                          <p
                            className="font-mono text-xs font-bold"
                            style={{ color: issue.coverAccentHex }}
                          >
                            {issue.issueNumber} · {issue.tag}
                          </p>
                          <h3 className="mt-0.5 font-display text-xl font-extrabold text-white sm:text-2xl">
                            {issue.title}
                          </h3>
                        </div>
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#070b12]/80 text-[#22e1ff]">
                          <ZoomIn className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                        <span>{issue.pages > 0 ? `${issue.pages} Pages` : issue.category === 'colouring' ? 'Printable A4' : 'Pages TBA'}</span>
                        {issue.fileSizeMb && issue.fileSizeMb.trim().toUpperCase() !== 'TBA' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{issue.fileSizeMb} PDF</span>
                          </>
                        )}
                        {issue.language && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{issue.language}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>Starring {featuredNames}</span>
                      </div>

                      {hasLongSynopsis ? (
                        <SynopsisDropdown text={localizedSynopsis} />
                      ) : (
                        <p className="mt-3 text-sm leading-relaxed text-slate-300">
                          {localizedSynopsis}
                        </p>
                      )}

                      <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-xs text-slate-300">
                        {issue.highlights.map((point) => (
                          <li key={point} className="flex items-center gap-2">
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#8bf03c]" aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Price + Actions Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.02] px-5 py-4 sm:px-6">
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`font-mono text-2xl font-bold tabular-nums ${isFree ? 'text-[#8bf03c]' : 'text-white'}`}
                      >
                        {isFree ? t('store.free') : formatPrice(issue.priceCents)}
                      </span>
                      {issue.originalPriceCents && (
                        <span className="font-mono text-xs tabular-nums text-slate-500 line-through">
                          {formatPrice(issue.originalPriceCents)}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onPreviewIssue(issue)}
                        className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#22e1ff]/60 hover:text-white cursor-pointer"
                      >
                        <BookOpen className="h-3.5 w-3.5 text-[#00D4FF]" aria-hidden="true" />
                        <span>
                          {isFree
                            ? t('store.pagePreviews')
                            : freeReviewPages > 0
                              ? t('store.readFreePages', { count: freeReviewPages })
                              : t('store.preview')}
                        </span>
                      </button>

                      {isFree ? (
                        <>
                          <a
                            href={`/api/free-download/${issue.id}?mode=inline`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="comic-cta-cyan inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-bold no-underline shrink-0"
                          >
                            <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{t('store.readFree')}</span>
                          </a>
                          <a
                            href={`/api/free-download/${issue.id}`}
                            className="comic-cta-green inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-bold no-underline shrink-0"
                          >
                            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{t('store.downloadFree')}</span>
                          </a>
                        </>
                      ) : isPurchased ? (
                        <button
                          type="button"
                          onClick={onOpenVault}
                          className="comic-cta-green inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Download PDF</span>
                        </button>
                      ) : !isAvailable ? (
                        <div
                          className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#ffc24b]/45 bg-[#ffc24b]/10 px-4 py-2 text-xs font-bold tracking-wide text-[#ffc24b]"
                          aria-label={`${issue.issueNumber} is coming up soon`}
                        >
                          <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{t('store.comingUpSoon')}</span>
                        </div>
                      ) : issue.stripeBuyButton ? (
                        <StripeBuyButton
                          buyButtonId={issue.stripeBuyButton.buyButtonId}
                          publishableKey={issue.stripeBuyButton.publishableKey}
                          className="min-h-[42px]"
                        />
                      ) : issue.purchaseUrl ? (
                        <a
                          href={issue.purchaseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="comic-cta-green inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 no-underline"
                        >
                          <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>
                            {t('store.buyNow')} · {formatPrice(issue.priceCents)}
                          </span>
                        </a>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => onAddToCart(issue.id)}
                            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                              inCart
                                ? 'border border-[#00D4FF]/60 bg-[#00D4FF]/15 text-[#00D4FF] hover:bg-[#00D4FF]/25'
                                : 'comic-cta-cyan'
                            }`}
                          >
                            {inCart ? (
                              <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            ) : (
                              <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            )}
                            <span>
                              {inCart ? t('store.inCart') : t('store.addToCart')}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onPurchaseIssue(issue.id)}
                            className="comic-cta-green inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{t('store.purchase')}</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Full-size cover zoom viewer */}
      {zoomIssue && zoomCover && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${zoomIssue.title} cover preview`}
          onClick={() => setZoomIssue(null)}
        >
          <button
            type="button"
            onClick={() => setZoomIssue(null)}
            aria-label={t('store.closeZoom')}
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-slate-200 backdrop-blur-sm transition-colors hover:border-white/40 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div
            className="w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={zoomCover}
              alt={`${zoomIssue.title} — ${zoomIssue.subtitle} cover`}
              referrerPolicy="no-referrer"
              className="mx-auto max-h-[82vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            <p className="mt-4 text-center font-mono text-xs font-bold text-[#00D4FF]">
              {zoomIssue.issueNumber} · {zoomIssue.title}
            </p>
            <p className="mt-1 text-center text-xs text-slate-400">{t('store.zoomCover')}</p>
          </div>
        </div>
      )}
      </section>
    </>
  );
}
