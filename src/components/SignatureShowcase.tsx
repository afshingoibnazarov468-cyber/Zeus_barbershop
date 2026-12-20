import { useState } from 'react';
import { ArrowRight, Check, Plus, Scissors } from 'lucide-react';
import { SIGNATURE_SERVICES } from '../data/shopData';
import { formatDuration, formatSomoniRange } from '../utils/storage';

interface SignatureShowcaseProps {
  selectedServiceIds: string[];
  onToggleService: (id: string) => void;
  onQuickBook: (id: string) => void;
}

export function SignatureShowcase({
  selectedServiceIds,
  onToggleService,
  onQuickBook,
}: SignatureShowcaseProps) {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  return (
    <section className="py-16 md:py-20 border-b border-white/[0.08] bg-[#0D0D10]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F0DF26]">
              Визитная карточка зала
            </p>
            <h2 className="mt-2 font-display font-bold uppercase text-[#F5F3EE] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.02]">
              Популярные процедуры ZEUS
            </h2>
          </div>
          <a
            href="#services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A6A39C] hover:text-[#F0DF26] transition-colors self-start sm:self-end"
          >
            <span>Открыть весь прайс (19)</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SIGNATURE_SERVICES.map((service) => {
            const isSelected = selectedServiceIds.includes(service.id);
            const isFailed = failedIds[service.id];
            return (
              <div
                key={service.id}
                className={`group flex flex-col rounded-sm overflow-hidden border transition-colors bg-[#121216] ${
                  isSelected
                    ? 'border-[#F0DF26]'
                    : 'border-white/[0.08] hover:border-white/25'
                }`}
              >
                <div className="relative h-52 overflow-hidden bg-[#0A0A0C]">
                  {service.featuredImage && !isFailed ? (
                    <img
                      src={service.featuredImage}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [service.id]: true }))
                      }
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#18181D]">
                      <Scissors className="w-8 h-8 text-[#F0DF26]" />
                    </div>
                  )}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#121216] via-[#121216]/40 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-3 left-4 font-display text-2xl font-bold text-[#F0DF26] tabular-nums">
                    {formatSomoniRange(service.priceMin, service.priceMax)}
                  </span>
                </div>

                <div className="flex-1 p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#A6A39C] tabular-nums">
                      {service.categoryLabel} · {formatDuration(service.durationMin)}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F5F3EE] uppercase leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#A6A39C] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleService(service.id)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-bold rounded-sm transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#F0DF26] text-[#0A0A0C]'
                          : 'bg-[#19191F] text-[#F5F3EE] hover:bg-[#F0DF26] hover:text-[#0A0A0C]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>В записи</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Добавить</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickBook(service.id)}
                      aria-label={`Сразу записаться на ${service.title}`}
                      className="w-9 h-9 inline-flex items-center justify-center rounded-sm border border-white/15 text-[#A6A39C] hover:border-[#F0DF26] hover:text-[#F0DF26] transition-colors shrink-0 cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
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
