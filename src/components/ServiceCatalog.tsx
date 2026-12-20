import { useMemo, useState } from 'react';
import { ArrowRight, Check, Plus, Search, X } from 'lucide-react';
import { CATEGORY_TABS, SERVICES } from '../data/shopData';
import type { ServiceCategory, ServiceItem } from '../types/booking';
import { formatDuration, formatSomoniRange } from '../utils/storage';

interface ServiceCatalogProps {
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onQuickBook: (serviceId: string) => void;
}

export function ServiceCatalog({
  selectedServiceIds,
  onToggleService,
  onQuickBook,
}: ServiceCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [query, setQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<ServiceCategory, number> = {
      all: SERVICES.length,
      haircuts: 0,
      beard: 0,
      face: 0,
      style_color: 0,
    };
    for (const s of SERVICES) counts[s.category]++;
    return counts;
  }, []);

  const filteredServices: ServiceItem[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((s) => {
      const catMatch = activeCategory === 'all' || s.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  return (
    <section id="services" className="py-16 md:py-24 border-b border-white/[0.08]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F0DF26]">
              Актуальный прайс-лист
            </p>
            <h2 className="mt-2 font-display font-bold uppercase text-[#F5F3EE] text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.02]">
              Все 19 услуг ZEUS Barbershop
            </h2>
            <p className="mt-3 text-base text-[#A6A39C] leading-[1.6]">
              Цены и длительность синхронизированы с онлайн-записью барбершопа.
              Отмечайте одну или несколько услуг — итоговая сумма и время
              подсчитываются автоматически.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#A6A39C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Найти услугу (борода, маска...)"
              aria-label="Поиск по услугам"
              className="w-full pl-10 pr-9 py-2.5 text-sm text-[#F5F3EE] placeholder:text-[#A6A39C]/60 bg-[#121216] border border-white/[0.1] rounded-sm focus:border-[#F0DF26] focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Очистить поиск"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#A6A39C] hover:text-[#F5F3EE] p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category segmented filter bar */}
        <div
          role="tablist"
          aria-label="Фильтр категорий услуг"
          className="flex items-center gap-1.5 p-1 bg-[#121216] border border-white/[0.08] rounded-sm overflow-x-auto no-scrollbar mb-8 w-fit max-w-full"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  isActive
                    ? 'bg-[#F0DF26] text-[#0A0A0C]'
                    : 'text-[#A6A39C] hover:text-[#F5F3EE]'
                }`}
              >
                {tab.label} ({categoryCounts[tab.id]})
              </button>
            );
          })}
        </div>

        {/* Hairline architectural ledger — 2 columns on large screens for richer density */}
        {filteredServices.length === 0 ? (
          <div className="py-16 text-center border-t border-b border-white/[0.08]">
            <p className="text-base text-[#F5F3EE] font-medium">
              По запросу «{query}» ничего не найдено
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 px-5 py-2.5 text-sm font-semibold text-[#0A0A0C] bg-[#F0DF26] hover:bg-[#F7EB59] rounded-sm transition-colors cursor-pointer"
            >
              Показать все услуги
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 border-t border-white/[0.1]">
            {filteredServices.map((service) => {
              const isSelected = selectedServiceIds.includes(service.id);
              return (
                <div
                  key={service.id}
                  className={`flex items-start justify-between gap-4 py-5 px-3 -mx-3 border-b border-white/[0.08] transition-colors rounded-sm ${
                    isSelected ? 'bg-[#17171D]' : 'hover:bg-[#121216]/70'
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="font-display text-lg font-bold text-[#F0DF26] tabular-nums shrink-0 pt-0.5">
                      {service.index}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-[#F5F3EE] leading-snug">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#A6A39C] leading-relaxed">
                        {service.description}
                      </p>
                      <p className="mt-1.5 text-xs text-[#A6A39C]/80 tabular-nums">
                        {service.categoryLabel}
                        <span className="mx-1.5 text-white/20" aria-hidden="true">
                          ·
                        </span>
                        {formatDuration(service.durationMin)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2.5 shrink-0">
                    <p className="font-display text-xl font-bold text-[#F5F3EE] tabular-nums whitespace-nowrap">
                      {formatSomoniRange(service.priceMin, service.priceMax)}
                    </p>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onToggleService(service.id)}
                        className={`inline-flex items-center justify-center gap-1 px-3 py-1.5 text-xs font-bold rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#F0DF26] text-[#0A0A0C] border-[#F0DF26]'
                            : 'border-white/15 text-[#F5F3EE] hover:border-[#F0DF26] hover:text-[#F0DF26]'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Выбрано</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Выбрать</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onQuickBook(service.id)}
                        title="Перейти к записи"
                        aria-label={`Записаться на: ${service.title}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-white/10 text-[#A6A39C] hover:text-[#F0DF26] hover:border-[#F0DF26]/70 transition-colors shrink-0 cursor-pointer"
                      >
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
