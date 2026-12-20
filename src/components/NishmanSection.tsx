import { useState } from 'react';
import { ArrowRight, Scissors } from 'lucide-react';
import { NISHMAN_SHOWCASE } from '../data/shopData';

interface NishmanSectionProps {
  onQuickBook: (serviceId: string) => void;
}

export function NishmanSection({ onQuickBook }: NishmanSectionProps) {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  return (
    <section
      id="nishman"
      className="py-16 md:py-24 border-b border-white/[0.08] bg-[#0A0A0C]"
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F0DF26]">
              Косметика зала
            </p>
            <h2 className="mt-2 font-display font-bold uppercase text-[#F5F3EE] text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.02]">
              Работаем на продукции Nishman
            </h2>
            <p className="mt-3 text-base text-[#A6A39C] leading-[1.6]">
              Для укладок, ухода за бородой и чистки лица наши мастера используют
              профессиональную мужскую косметику Nishman — чистый аромат,
              стойкая фиксация и бережный уход за кожей.
            </p>
          </div>
          <p className="text-xs sm:text-sm text-[#A6A39C] shrink-0">
            Доступно на каждом визите
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {NISHMAN_SHOWCASE.map((card) => {
            const isFailed = failedIds[card.id];
            return (
              <div
                key={card.id}
                className="group bg-[#121216] border border-white/[0.08] hover:border-[#F0DF26]/40 rounded-sm overflow-hidden flex flex-col transition-colors"
              >
                <div className="relative h-64 sm:h-80 overflow-hidden bg-[#0D0D10]">
                  {!isFailed ? (
                    <img
                      src={card.image}
                      alt={card.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [card.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#141418] text-[#A6A39C]">
                      <Scissors className="w-8 h-8 text-[#F0DF26] mb-2" />
                      <span className="text-sm text-[#F5F3EE]">{card.title}</span>
                    </div>
                  )}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#121216] via-[#121216]/35 to-transparent"
                    aria-hidden="true"
                  />
                  <p className="absolute bottom-4 left-6 text-xs font-semibold uppercase tracking-[0.1em] text-[#F0DF26]">
                    {card.kicker}
                  </p>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5F3EE]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#A6A39C] leading-relaxed">
                      {card.description}
                    </p>
                    <p className="mt-4 text-xs text-[#F5F3EE]/85">
                      {card.items.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onQuickBook(card.linkedServiceId)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0A0A0C] bg-[#F0DF26] hover:bg-[#F7EB59] rounded-sm transition-colors cursor-pointer"
                    >
                      <span>{card.linkedServiceLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="text-xs text-[#A6A39C]">
                      Уточнить наличие можно у мастера
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
