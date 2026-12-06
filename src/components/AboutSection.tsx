import { FileCheck2, Lock, Sparkles } from 'lucide-react';

interface AboutSectionProps {
  onOpenStore: () => void;
}

export default function AboutSection({ onOpenStore }: AboutSectionProps) {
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
                About Us · Boozy &amp; Byte Press
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white">
                Independent comic craft built for permanent ownership
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Boozy &amp; Byte Press is an independent digital comic studio dedicated to
                atmospheric spirit folklore, bold silhouette design, and tactile comic panel
                storytelling. Every character sheet, turnaround, and expression matrix in our
                universe is illustrated in high resolution before a single chapter goes to letterpress.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                We reject restrictive reader apps and locked subscriptions. When you purchase a
                Boozy &amp; Byte PDF comic, our server unlocks a secure, signed download link for a
                clean, archival PDF you can read on iPad, Kindle Scribe, desktop, or print at home
                forever.
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={onOpenStore}
                  className="comic-cta-green inline-flex min-h-[44px] items-center rounded-lg px-5 py-2.5 text-sm font-bold whitespace-nowrap cursor-pointer"
                >
                  Explore Digital Issues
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
                    01. Archival 300 DPI DRM-Free PDFs
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    Every issue bundles full-color comic pages alongside high-resolution character
                    turnarounds, props, and creator script excerpts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#070B12] text-[#4ADE00]">
                  <Lock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    02. Cryptographically Signed Checkout Vault
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    Orders generate time-bounded HMAC-SHA256 download tokens bound to your email
                    address and capped per order to protect creator distribution.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#070B12] text-[#F472B6]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    03. Six-Spirit Universe Expansion
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    Volume 1 introduces Boozy, Byte, Zephyr, Bloom, Vex, and Wisp—setting the
                    stage for seasonal spin-off dossiers and collector artbooks.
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
