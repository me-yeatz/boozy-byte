import { Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n';

interface ColouringEditionSectionProps {
  onShopIssue: () => void;
}

export default function ColouringEditionSection({ onShopIssue }: ColouringEditionSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="colouring" className="relative overflow-hidden border-b border-white/10 bg-[#080d17]/60 py-16 sm:py-20">
      <div className="comic-halftone pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow eyebrow--pink">{t('colouring.eyebrow')}</span>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold tracking-tight text-white">
              {t('colouring.title')}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">{t('colouring.body')}</p>
          </div>

          <button
            type="button"
            onClick={onShopIssue}
            className="comic-cta-cyan min-h-[46px] shrink-0 self-start whitespace-nowrap px-6 py-2.5 text-xs lg:self-auto"
          >
            {t('colouring.readCta')}
          </button>
        </div>

        {/* Cover + first colouring page */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <figure className="comic-panel comic-panel-interactive overflow-hidden">
            <img
              src="/previews/colouring-tales/cover.webp"
              alt="Boozy & Byte: Tales of Aethelgard — colouring book front cover poster"
              referrerPolicy="no-referrer"
              className="block w-full"
            />
            <figcaption className="border-t border-white/10 p-4 text-xs font-medium text-slate-400">
              Tales of Aethelgard · Front Cover Poster
            </figcaption>
          </figure>

          <figure className="comic-panel comic-panel-interactive overflow-hidden">
            <img
              src="/previews/colouring-tales/page-01.webp"
              alt="Tales of Aethelgard colouring book — sample line-art page"
              referrerPolicy="no-referrer"
              className="block w-full"
            />
            <figcaption className="border-t border-white/10 p-4 text-xs font-medium text-slate-400">
              Tales of Aethelgard · Sample Colouring Page
            </figcaption>
          </figure>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
          <span className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-[#8bf03c]/50 bg-[#8bf03c]/10 px-3.5 py-2 text-xs font-bold tracking-wide text-[#8bf03c]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {t('store.nowAvailable')}
          </span>
          <p className="text-xs text-slate-400">{t('colouring.availableNote')}</p>
        </div>
      </div>
    </section>
  );
}
