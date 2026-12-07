import { Clock } from 'lucide-react';
import { useLanguage } from '../i18n';

interface ColouringEditionSectionProps {
  onShopIssue: () => void;
}

export default function ColouringEditionSection({ onShopIssue }: ColouringEditionSectionProps) {
  const { t, language } = useLanguage();

  return (
    <section id="colouring" className="border-b border-slate-800/80 bg-[#090E18] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#F472B6]">
              {t('colouring.eyebrow')}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t('colouring.title')}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">{t('colouring.body')}</p>
          </div>

          <button
            type="button"
            onClick={onShopIssue}
            className="comic-cta-cyan inline-flex min-h-[42px] items-center justify-center rounded-lg px-5 py-2.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            {t('colouring.readCta')}
          </button>
        </div>

        {/* Cover + first customer-review page artwork */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <figure className="comic-panel overflow-hidden rounded-2xl">
            <img
              src="/previews/ed04-colouring/cover.webp"
              alt="Rahsia Disebalik Topeng Vex — colouring edition cover artwork"
              referrerPolicy="no-referrer"
              className="block aspect-[4/3] w-full object-cover"
            />
            <figcaption className="border-t border-slate-800 p-4 text-xs text-slate-400">
              Rahsia Disebalik Topeng Vex · Cover
            </figcaption>
          </figure>

          <figure className="comic-panel overflow-hidden rounded-2xl">
            <img
              src="/previews/ed04-colouring/page-01.webp"
              alt="Rahsia Disebalik Topeng Vex — first colouring edition page"
              referrerPolicy="no-referrer"
              className="block aspect-[4/3] w-full object-cover"
            />
            <figcaption className="border-t border-slate-800 p-4 text-xs text-slate-400">
              Rahsia Disebalik Topeng Vex · Page 1
            </figcaption>
          </figure>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-800 bg-[#0B1220] px-5 py-4">
          <span className="inline-flex min-h-[36px] items-center gap-2 rounded-lg border border-[#FFB020]/50 bg-[#FFB020]/10 px-3.5 py-2 text-xs font-bold tracking-wide text-[#FFB020]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {t('store.comingUpSoon')}
          </span>
          <p className="text-xs text-slate-400">
            {t('store.comingSoonNote', { comingSoon: t('store.comingUpSoon') })}
          </p>
        </div>
      </div>
    </section>
  );
}
