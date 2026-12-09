import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { CharacterProfile } from '../data/comicData';

interface CharacterSheetModalProps {
  character: CharacterProfile | null;
  onClose: () => void;
}

export default function CharacterSheetModal({ character, onClose }: CharacterSheetModalProps) {
  useEffect(() => {
    if (!character) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [character, onClose]);

  if (!character) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${character.name} full character sheet`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="comic-panel relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl p-4 sm:p-6"
      >
        <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/10 pb-3">
          <div>
            <h3 className="font-display text-xl font-bold text-white">
              {character.name} — {character.title}
            </h3>
            <p className="font-mono text-xs text-slate-400">
              {character.type} · {character.element} · {character.paletteLabel}
            </p>
          </div>

          <button
            type="button"
            aria-label="Close character sheet"
            onClick={onClose}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-200 transition-colors hover:border-white/40 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#070b12]">
          <img
            src={character.sheetImage}
            alt={`${character.name} full production sheet`}
            referrerPolicy="no-referrer"
            className="block h-auto w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
