import { useEffect, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Clock, Download, Lock, ShoppingBag, X } from 'lucide-react';
import { formatPrice, getIssueAvailability, type ComicIssue } from '../data/comicData';
import { useLanguage } from '../i18n';
import StripeBuyButton from './StripeBuyButton';

const MAX_FREE_PREVIEW_PAGES = 2;

interface IssuePreviewModalProps {
  issue: ComicIssue | null;
  isPurchased?: boolean;
  isInCart?: boolean;
  onClose: () => void;
  onPurchase: (issueId: string) => void;
  onOpenVault?: () => void;
}

export default function IssuePreviewModal({
  issue,
  isPurchased = false,
  isInCart = false,
  onClose,
  onPurchase,
  onOpenVault,
}: IssuePreviewModalProps) {
  const { t } = useLanguage();
  const [readerIndex, setReaderIndex] = useState<number | null>(null);

  const rawPages = issue?.previewPages ?? null;
  // Strictly enforce at most 2 unlocked pages regardless of catalog metadata
  const pages = rawPages
    ? rawPages.map((page, index) => {
        const isLocked = page.locked || index >= MAX_FREE_PREVIEW_PAGES;
        return {
          ...page,
          locked: isLocked,
          image: isLocked ? undefined : page.image,
        };
      })
    : null;
  const freePages = pages ? pages.filter((page) => !page.locked) : [];
  const freePageCount = freePages.length;

  useEffect(() => {
    setReaderIndex(null);
  }, [issue?.id]);

  useEffect(() => {
    if (!issue) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (readerIndex !== null && freePageCount > 0) {
        if (e.key === 'ArrowRight') {
          setReaderIndex((prev) =>
            prev === null ? null : Math.min(freePageCount - 1, prev + 1)
          );
        } else if (e.key === 'ArrowLeft') {
          setReaderIndex((prev) => (prev === null ? null : Math.max(0, prev - 1)));
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [issue, readerIndex, freePageCount, onClose]);

  if (!issue) return null;

  const currentPage =
    readerIndex !== null && readerIndex >= 0 && readerIndex < freePageCount
      ? freePages[readerIndex]
      : null;

  const isAvailable = getIssueAvailability(issue) === 'available';
  const isFree = Boolean(issue.isFree) || issue.priceCents === 0;
  const freeReadUrl = `/api/free-download/${issue.id}?mode=inline`;
  const freeDownloadUrl = `/api/free-download/${issue.id}`;

  const handlePrimaryAction = () => {
    if (isFree) {
      window.open(freeReadUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (isPurchased && onOpenVault) {
      onOpenVault();
      onClose();
      return;
    }
    if (!isAvailable) {
      return;
    }
    if (issue.stripeBuyButton) {
      // Stripe embedded buy button handles checkout.
      return;
    }
    if (issue.purchaseUrl) {
      window.open(issue.purchaseUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    onPurchase(issue.id);
    onClose();
  };

    const panelWidthClass = pages && pages.length > 0 ? 'max-w-5xl' : 'max-w-2xl';
  const footerLabel = isPurchased
    ? `${t('modal.downloadPdf')} in Vault`
    : !isAvailable
      ? t('modal.comingSoon')
      : issue.purchaseUrl
        ? `${t('modal.buySecurely')} · ${formatPrice(issue.priceCents)}`
        : isInCart
          ? t('nav.checkout')
          : pages
            ? `${t('modal.purchase')} · ${formatPrice(issue.priceCents)}`
            : `${t('modal.addToCart')} · ${formatPrice(issue.priceCents)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="issue-preview-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`comic-panel flex max-h-[92vh] w-full ${panelWidthClass} flex-col overflow-hidden rounded-2xl`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {pages && pages.length > 0 && (
              <img
                src={issue.coverImage || pages[0].thumbnail}
                alt=""
                className="hidden h-14 w-20 shrink-0 rounded-md border border-slate-700 object-cover sm:block"
              />
            )}
            <div className="min-w-0">
              <p
                className="font-mono text-xs font-bold"
                style={{ color: issue.coverAccentHex }}
              >
                {issue.issueNumber}
                {isFree
                  ? ` · ${issue.pages} pages · ${t('store.free')}`
                  : currentPage
                    ? ` · Page ${currentPage.pageNumber} of ${issue.pages} · ${t('modal.freePages', { count: freePageCount })}`
                    : pages && pages.length > 0
                      ? ` · ${freePageCount} of ${issue.pages} pages free`
                      : ' · Sample Script Excerpt'}
              </p>
              <h3
                id="issue-preview-title"
                className="mt-0.5 truncate font-display text-xl font-extrabold text-white sm:text-2xl"
              >
                {issue.title}
              </h3>
              <p className="truncate text-xs text-slate-400">{issue.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            aria-label={t('modal.close')}
            onClick={onClose}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-200 transition-colors hover:border-white/40 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6">
          {pages && currentPage ? (
            /* ---------- 2-PAGE FREE READER ---------- */
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setReaderIndex(null)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#070B12] px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  {t('modal.allPages')}
                </button>
                <div role="tablist" aria-label="Free preview pages" className="flex items-center gap-2">
                  {freePages.map((page, index) => {
                    const active = index === readerIndex;
                    return (
                      <button
                        key={page.pageNumber}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setReaderIndex(index)}
                        className={`min-h-[34px] rounded-md px-3 py-1 font-mono text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#00D4FF] text-[#041019]'
                            : 'border border-slate-700 bg-[#0F1726] text-slate-300 hover:border-slate-500 hover:text-white'
                        }`}
                      >
                        Page {page.pageNumber}
                      </button>
                    );
                  })}
                </div>

                <span className="font-mono text-xs text-slate-400">
                  Page {currentPage.pageNumber} of {issue.pages} ·{' '}
                  <span className="text-[#4ADE00]">Free preview</span>
                </span>
              </div>

              <div className="overflow-hidden rounded-xl border-2 border-slate-700 bg-[#070B12]">
                <img
                  src={currentPage.image || currentPage.thumbnail}
                  alt={`${issue.title} — page ${currentPage.pageNumber}`}
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  className="mx-auto block max-h-[60vh] w-auto max-w-full select-none object-contain"
                />
              </div>

              <p className="mt-2 text-center text-[11px] text-slate-500">
                {isFree
                  ? `Pages 1–${freePageCount} are a sample — read all ${issue.pages} pages free in the full reader.`
                  : `Free preview is limited to pages 1–${freePageCount}. Pages ${freePageCount + 1}–${issue.pages} remain locked for purchase.`}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={readerIndex === 0}
                  onClick={() =>
                    setReaderIndex((index) =>
                      index === null ? null : Math.max(0, index - 1)
                    )
                  }
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0F1726] px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  {t('modal.previous')}
                </button>

                {readerIndex !== null && readerIndex < freePageCount - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setReaderIndex((index) =>
                        index === null ? null : Math.min(freePageCount - 1, index + 1)
                      )
                    }
                    className="comic-cta-cyan inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold cursor-pointer"
                  >
                    {t('modal.nextFree')}
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handlePrimaryAction}
                    className="comic-cta-green inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold cursor-pointer"
                  >
                    {isFree ? (
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : isPurchased ? (
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {isFree
                      ? t('modal.readFullFree')
                      : isPurchased
                        ? t('modal.downloadPdf')
                        : `${t('modal.unlock')} ${freePageCount + 1}–${issue.pages}`}
                  </button>
                )}
              </div>
            </div>
          ) : pages ? (
            /* ---------- PAGE ICON GRID (2 FREE + REST LOCKED) ---------- */
            <div>
              <div className="mb-5 flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="font-display text-sm font-bold text-white">
                    {isFree ? t('modal.readFullFree') : `Read pages 1–${freePageCount} free`}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {isFree
                      ? t('modal.freeBody')
                      : pages.length >= issue.pages
                        ? `Every page of the book is shown below. Pages 1–${freePageCount} are readable now; pages ${freePageCount + 1}–${issue.pages} stay locked until you purchase the full PDF.`
                        : `Pages 1–${freePageCount} are readable now. Purchase the full PDF to unlock the remaining ${issue.pages - freePageCount} pages.`}
                  </p>
                </div>
                {isFree ? (
                  <a
                    href={freeReadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="comic-cta-cyan inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-bold no-underline"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    {t('modal.readFullFree')}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setReaderIndex(0)}
                    className="comic-cta-cyan inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-bold whitespace-nowrap cursor-pointer"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    {t('modal.freePages', { count: freePageCount })}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
                {pages.map((page, index) =>
                  isFree ? (
                    <a
                      key={page.pageNumber}
                      href={`${freeReadUrl}#page=${page.pageNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Read free page ${page.pageNumber}`}
                      className="group relative overflow-hidden rounded-lg border-2 border-[#8bf03c]/40 bg-[#070b12] text-left transition-transform hover:-translate-y-0.5 hover:border-[#8bf03c]"
                    >
                      <div className="aspect-[792/612] w-full overflow-hidden">
                        <img
                          src={page.thumbnail}
                          alt={`${issue.title} — page ${page.pageNumber} preview`}
                          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                      </div>
                      <span className="absolute left-2 top-2 rounded bg-[#8bf03c] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#06140a]">
                        {t('store.free')}
                      </span>
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070b12] via-[#070b12]/70 to-transparent px-2 pb-1.5 pt-5 font-mono text-[10px] font-bold text-white">
                        PAGE {page.pageNumber}
                      </span>
                    </a>
                  ) : page.locked ? (
                    <button
                      key={page.pageNumber}
                      type="button"
                      onClick={handlePrimaryAction}
                      aria-label={`Page ${page.pageNumber} is locked. Click to purchase the full PDF.`}
                      className="group relative overflow-hidden rounded-lg border-2 border-slate-800 bg-[#070B12] text-left transition-colors hover:border-[#4ADE00] cursor-pointer"
                    >
                      <div className="aspect-[792/612] w-full overflow-hidden">
                        <img
                          src={page.thumbnail}
                          alt=""
                          draggable={false}
                          className="h-full w-full scale-105 object-cover opacity-45 blur-[2px] transition-opacity group-hover:opacity-60"
                        />
                      </div>
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-[#03060B]/30">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-500/80 bg-[#070B12]/90">
                          <Lock className="h-3.5 w-3.5 text-[#4ADE00]" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[10px] font-bold text-white">
                          PAGE {page.pageNumber}
                        </span>
                        <span className={`text-[10px] font-semibold opacity-0 transition-opacity group-hover:opacity-100 ${!isPurchased && !isAvailable ? 'text-[#FFB020]' : 'text-[#4ADE00]'}`}>
                          {isPurchased ? (
                            t('modal.downloadPdf')
                          ) : !isAvailable
                            ? t('modal.comingSoon')
                            : issue.stripeBuyButton
                              ? t('store.buyNow')
                              : issue.purchaseUrl
                                ? t('modal.buySecurely')
                                : t('modal.unlock')}
                        </span>
                      </div>
                    </button>
                  ) : (
                    <button
                      key={page.pageNumber}
                      type="button"
                      onClick={() => setReaderIndex(index)}
                      aria-label={`Read free page ${page.pageNumber}`}
                      className="group relative overflow-hidden rounded-lg border-2 border-[#00D4FF]/50 bg-[#070B12] text-left transition-transform hover:-translate-y-0.5 hover:border-[#00D4FF] cursor-pointer"
                    >
                      <div className="aspect-[792/612] w-full overflow-hidden">
                        <img
                          src={page.thumbnail}
                          alt={`${issue.title} — page ${page.pageNumber} preview`}
                          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                      </div>
                      <span className="absolute left-2 top-2 rounded bg-[#4ADE00] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#051402]">
                        FREE
                      </span>
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070B12] via-[#070B12]/70 to-transparent px-2 pb-1.5 pt-5 font-mono text-[10px] font-bold text-white">
                        PAGE {page.pageNumber}
                      </span>
                    </button>
                  )
                )}
              </div>

              <p className="mt-4 text-center text-[11px] text-slate-500">
                {isFree
                  ? t('modal.freeBody')
                  : `Locked pages are shown as blurred thumbnails. Click any locked page to buy the complete ${issue.pages}-page PDF.`}
              </p>
            </div>
          ) : (
            /* ---------- SCRIPT EXCERPT FALLBACK ---------- */
            <div className="space-y-6">
              {issue.chapters.slice(0, 2).map((chapter) => (
                <div
                  key={chapter.heading}
                  className="rounded-xl border border-slate-800 bg-[#070B12] p-4 sm:p-5"
                >
                  <h4 className="font-display text-base font-bold text-[#00D4FF]">
                    {chapter.heading}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {chapter.narrative}
                  </p>

                  <div className="mt-4 space-y-2.5 border-t border-slate-800/80 pt-3">
                    {chapter.dialogue.map((beat, idx) => (
                      <p
                        key={idx}
                        className="font-mono text-xs leading-relaxed text-slate-200"
                      >
                        <span className="font-bold text-[#4ADE00]">{beat.speaker}:</span>{' '}
                        “{beat.line}”
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sticky purchase footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#070b12]/80 px-4 py-4 sm:px-6">
          <div>
            <p className="font-mono text-[11px] text-slate-400">
              {isFree
                ? `All ${issue.pages} pages free · ${issue.fileSizeMb} PDF`
                : issue.category === 'colouring'
                  ? 'Printable A4 line-art colouring PDF'
                  : pages && pages.length > 0
                    ? `${freePageCount} of ${issue.pages} pages free · ${issue.fileSizeMb} PDF`
                    : `Full ${issue.pages}-page PDF · ${issue.fileSizeMb}`}
            </p>
            <p className="font-mono text-sm text-slate-300">
              Full PDF ·{' '}
              <strong className={isFree ? 'text-[#8bf03c]' : 'text-white'}>
                {isFree ? t('store.free') : formatPrice(issue.priceCents)}
              </strong>
              {issue.originalPriceCents && (
                <span className="ml-2 text-xs text-slate-500 line-through">
                  {formatPrice(issue.originalPriceCents)}
                </span>
              )}
            </p>
          </div>

          {isFree ? (
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={freeReadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="comic-cta-cyan inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-xs font-bold no-underline"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                {t('modal.readFullFree')}
              </a>
              <a
                href={freeDownloadUrl}
                className="comic-cta-green inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-xs font-bold no-underline"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {t('store.downloadFree')}
              </a>
            </div>
          ) : !isPurchased && !isAvailable ? (
            <div className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#FFB020]/45 bg-[#FFB020]/10 px-5 py-2.5 text-xs font-bold tracking-wide text-[#FFB020] whitespace-nowrap">
              <Clock className="h-4 w-4" aria-hidden="true" />
              COMING UP SOON
            </div>
          ) : issue.stripeBuyButton && !isPurchased ? (
            <StripeBuyButton
              buyButtonId={issue.stripeBuyButton.buyButtonId}
              publishableKey={issue.stripeBuyButton.publishableKey}
              className="min-h-[44px]"
            />
          ) : (
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="comic-cta-green inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              {isPurchased ? (
                <Download className="h-4 w-4" aria-hidden="true" />
              ) : pages ? (
                <Lock className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              )}
              {footerLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
