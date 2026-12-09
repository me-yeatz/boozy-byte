import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../i18n';

interface SynopsisDropdownProps {
  text: string;
}

export default function SynopsisDropdown({ text }: SynopsisDropdownProps) {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-semibold text-[#22e1ff] transition-colors hover:text-white"
      >
        <span>{open ? t('store.hideSynopsis') : t('store.readSynopsis')}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <p className="whitespace-pre-line border-t border-white/10 px-3.5 py-3 text-sm leading-relaxed text-slate-300">
          {text}
        </p>
      )}
    </div>
  );
}
