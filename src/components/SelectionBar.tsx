import { ArrowRight } from 'lucide-react';
import { formatDuration, formatSomoniRange } from '../utils/storage';

interface SelectionBarProps {
  count: number;
  totalPriceMin: number;
  totalPriceMax: number;
  totalDurationMin: number;
  visible: boolean;
  onContinue: () => void;
}

export function SelectionBar({
  count,
  totalPriceMin,
  totalPriceMax,
  totalDurationMin,
  visible,
  onContinue,
}: SelectionBarProps) {
  if (!visible || count === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-30 flex justify-center pointer-events-none">
      <div className="pointer-events-auto w-full max-w-xl bg-[#141418]/96 backdrop-blur-md border border-[#F0DF26]/60 rounded-sm px-4 py-3 flex items-center justify-between gap-4 shadow-2xl">
        <div className="min-w-0">
          <p className="text-sm font-bold text-[#F5F3EE] truncate tabular-nums">
            Услуг: {count}
            <span className="mx-2 text-white/25">·</span>
            <span className="text-[#F0DF26]">
              {formatSomoniRange(totalPriceMin, totalPriceMax)}
            </span>
          </p>
          <p className="text-xs text-[#A6A39C] tabular-nums">
            Время визита: {formatDuration(totalDurationMin)}
          </p>
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0A0A0C] bg-[#F0DF26] hover:bg-[#F7EB59] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>К записи</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
