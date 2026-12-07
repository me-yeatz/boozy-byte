import { useEffect, useState } from 'react';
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
import StripeBuyButton from './StripeBuyButton';

export type StoreFilter = 'all' | 'issues' | 'bundles';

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
  const { t } = useLanguage();
  const [zoomIssue, setZoomIssue] = useState<ComicIssue | null>(null);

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
    if (filter === 'issues' && item.id === 'complete-bundle') return false;
    if (filter === 'bundles' && item.id !== 'complete-bundle') return false;
    if (characterFilterId && !item.featuredCharacterIds.includes(characterFilterId)) return false;
    return true;
  });

  return (
    <>
      {/* How to Purchase — collapsible dropdown above the store catalog */}
      <section className="border-b border-slate-800/80 bg-[#090E18] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <details className="group rounded-2xl border border-slate-800 bg-[#0B1220]">
            <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#4ADE00] uppercase">
                  {t('store.howTo')}
                </p>
                <p className="mt-1 font-display text-lg font-extrabold text-white sm:text-xl">
                  {t('store.howToTitle')}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#070B12] text-slate-200 transition-transform duration-200 group-open:rotate-180"
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </summary>

            <div className="border-t border-slate-800 px-5 py-6 sm:px-6">
              <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <li className="rounded-xl border border-slate-800 bg-[#070B12] p-5">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#00D4FF] uppercase">
                    {t('store.stepPreview')}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">{t('store.stepPreview')}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {t('store.stepPreviewBody')}
                  </p>
                </li>
                <li className="rounded-xl border border-slate-800 bg-[#070B12] p-5">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#4ADE00] uppercase">
                    {t('store.stepCheckout')}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">{t('store.stepCheckout')}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {t('store.stepCheckoutBody')}
                  </p>
                </li>
                <li className="rounded-xl border border-slate-800 bg-[#070B12] p-5">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#F472B6] uppercase">
                    {t('store.stepDownload')}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">{t('store.stepDownload')}</p>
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

      <section id="store" className="border-b border-slate-800/80 bg-[#090E18] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#4ADE00]">
              {t('store.eyebrow')}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t('store.title')}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {t('store.body')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Segmented Filter Control */}
            <div
              role="group"
              aria-label="Filter comic editions"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#070B12] p-1"
            >
              {(
                [
                  { id: 'all', label: 'All Editions' },
                  { id: 'issues', label: 'Single Issues' },
                  { id: 'bundles', label: 'Bundles' },
                ] as const
              ).map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onChangeFilter(tab.id)}
                    className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#00D4FF] text-[#041019]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {completedOrdersCount > 0 && (
              <button
                type="button"
                onClick={onOpenVault}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#4ADE00]/60 bg-[#070B12] px-4 py-2 text-xs font-bold text-[#4ADE00] hover:bg-[#4ADE00]/10 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Download Vault ({completedOrdersCount})</span>
              </button>
            )}
          </div>
        </div>

        {activeFilterCharacter && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#0F1726] px-4 py-2.5 text-xs">
            <span className="text-slate-300">
              Showing PDF editions featuring{' '}
              <strong className="text-white">{activeFilterCharacter.name}</strong> (
              {activeFilterCharacter.title})
            </span>
            <button
              type="button"
              onClick={onClearCharacterFilter}
              className="font-semibold text-[#00D4FF] hover:underline cursor-pointer"
            >
              Show All Issues
            </button>
          </div>
        )}

        {/* Store Catalog Grid */}
        {filteredIssues.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-[#070B12] px-6 py-14 text-center">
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
              const hasLongSynopsis =
                issue.synopsis.includes('\n') || issue.synopsis.length > 240;

              return (
                <article
                  key={issue.id}
                  className="comic-panel comic-panel-interactive flex flex-col justify-between overflow-hidden rounded-2xl"
                >
                  <div>
                    {/* Cover Visual Frame */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800 bg-[#070B12]">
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
                          className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-110"
                        />
                      </button>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B12] via-[#070B12]/35 to-transparent" />
                      <div className="pointer-events-none absolute left-4 top-4 z-10">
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
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-[#070B12]/80 text-[#00D4FF]">
                          <ZoomIn className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                        <span>{issue.pages > 0 ? `${issue.pages} Pages` : 'Pages TBA'}</span>
                        <span aria-hidden="true">·</span>
                        <span>{issue.fileSizeMb} PDF</span>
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
                        <details className="group mt-3 rounded-lg border border-slate-800 bg-[#070B12]/60 px-3.5 py-2.5">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-xs font-semibold text-[#00D4FF] [&::-webkit-details-marker]:hidden">
                            <span className="group-open:hidden">{t('store.readSynopsis')}</span>
                            <span className="hidden group-open:inline">{t('store.hideSynopsis')}</span>
                            <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                          </summary>
                          <p className="mt-3 whitespace-pre-line border-t border-slate-800 pt-3 text-sm leading-relaxed text-slate-300">
                            {issue.synopsis}
                          </p>
                        </details>
                      ) : (
                        <p className="mt-3 text-sm leading-relaxed text-slate-300">
                          {issue.synopsis}
                        </p>
                      )}

                      <ul className="mt-4 space-y-1.5 border-t border-slate-800/80 pt-4 text-xs text-slate-300">
                        {issue.highlights.map((point) => (
                          <li key={point} className="flex items-center gap-2">
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#4ADE00]" aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Price + Actions Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-[#0B1220] px-5 py-4 sm:px-6">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-2xl font-bold tabular-nums text-white">
                        {formatPrice(issue.priceCents)}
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
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#070B12] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <BookOpen className="h-3.5 w-3.5 text-[#00D4FF]" aria-hidden="true" />
                        <span>
                          {freeReviewPages > 0 ? t('store.readFreePages', { count: freeReviewPages }) : t('store.preview')}
                        </span>
                      </button>

                      {isPurchased ? (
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
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#FFB020]/45 bg-[#FFB020]/10 px-4 py-2 text-xs font-bold tracking-wide text-[#FFB020] whitespace-nowrap shrink-0"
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
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700 bg-[#0F1726] text-slate-200 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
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
