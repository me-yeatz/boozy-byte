import { FileCheck2, Lock, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n';

interface AboutSectionProps {
  onOpenStore: () => void;
}

export default function AboutSection({ onOpenStore }: AboutSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="comic-panel rounded-2xl p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img
                src="/brand/yeatz-logo-256.webp"
                srcSet="/brand/yeatz-logo-256.webp 256w, /brand/yeatz-logo-512.webp 512w"
                sizes="(min-width: 640px) 112px, 88px"
                alt="Yeatz Studio logo"
                width={256}
                height={256}
                loading="lazy"
                decoding="async"
                className="mb-5 h-[88px] w-[88px] rounded-2xl border border-slate-800/80 bg-[#070B12]/70 object-contain p-2 shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:h-28 sm:w-28"
              />
              <p className="font-mono text-xs font-medium text-[#00D4FF]">
                {t('about.eyebrow')}
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white">
                {t('about.title')}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {t('about.body')}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                {t('about.body2')}
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={onOpenStore}
                  className="comic-cta-green inline-flex min-h-[44px] items-center rounded-lg px-5 py-2.5 text-sm font-bold whitespace-nowrap cursor-pointer"
                >
                  {t('about.explore')}
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 border-t border-slate-800 pt-6 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#070B12] text-[#00D4FF]">
                  <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    {t('about.point1Title')}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {t('about.point1Body')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#070B12] text-[#4ADE00]">
                  <Lock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    {t('about.point2Title')}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {t('about.point2Body')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#070B12] text-[#F472B6]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    {t('about.point3Title')}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {t('about.point3Body')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
