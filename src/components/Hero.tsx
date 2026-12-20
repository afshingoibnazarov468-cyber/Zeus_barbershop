import { useState } from 'react';
import { ArrowRight, Phone, Scissors, Zap } from 'lucide-react';
import {
  BARBERS,
  BRAND_MARQUEE_ITEMS,
  HERO_IMAGE,
  SHOP_INFO,
} from '../data/shopData';

interface HeroProps {
  onStartBooking: () => void;
  onQuickSlot: (barberId: string, time: string) => void;
}

export function Hero({ onStartBooking, onQuickSlot }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  const featuredMasters = BARBERS.slice(0, 3);

  return (
    <section id="top" className="relative zeus-grid-bg border-b border-white/[0.08]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10 pt-8 pb-10 md:pt-12 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Monumental Editorial Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#A6A39C]">
                <span className="text-[#F0DF26] font-semibold">
                  {SHOP_INFO.estd}
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>{SHOP_INFO.tagline}</span>
              </div>

              <h1 className="mt-5 font-display font-bold uppercase text-[#F5F3EE] text-[clamp(2.9rem,6vw,5.4rem)] leading-[0.96] tracking-[0.005em] max-w-2xl">
                Мужской стиль и сила в каждой детали
              </h1>

              <p className="mt-6 text-base md:text-[17px] leading-[1.65] text-[#A6A39C] max-w-[54ch]">
                Стрижем и бреем с 10:00 до 22:00 в Душанбе ({SHOP_INFO.landmark}).
                В нашем меню 19 услуг, оригинальная косметика Nishman, команда
                ПРО-барберов и обучение новой профессии.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
                <button
                  type="button"
                  onClick={onStartBooking}
                  className="inline-flex items-center gap-2.5 px-7 py-4 text-sm font-bold text-[#0A0A0C] bg-[#F0DF26] hover:bg-[#F7EB59] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Zap className="w-4 h-4" aria-hidden="true" />
                  <span>Записаться онлайн</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#services"
                  className="inline-flex items-center py-2 text-sm font-semibold text-[#F5F3EE] border-b border-[#F0DF26]/60 hover:border-[#F0DF26] hover:text-[#F0DF26] transition-colors whitespace-nowrap shrink-0"
                >
                  Прайс (19 услуг)
                </a>

                <a
                  href={`tel:${SHOP_INFO.phoneHref}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A6A39C] hover:text-[#F5F3EE] transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#F0DF26]" aria-hidden="true" />
                  <span>{SHOP_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Interactive Quick-Slot Bar inside Hero */}
            <div className="mt-10 bg-[#121216]/90 border border-white/[0.1] rounded-sm p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <p className="text-xs sm:text-sm font-semibold text-[#F5F3EE]">
                  Ближайшие свободные окна на завтра
                </p>
                <a
                  href="#barbers"
                  className="text-xs text-[#F0DF26] hover:underline"
                >
                  Все мастера
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {featuredMasters.map((m) => (
                  <div
                    key={m.id}
                    className="p-3 bg-[#0A0A0C] border border-white/[0.08] rounded-sm flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={m.avatar}
                        alt={m.name}
                        className="w-9 h-9 rounded-full shrink-0 border border-white/10"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#F5F3EE] truncate">
                          {m.name}
                        </p>
                        <p className="text-[11px] text-[#A6A39C] truncate">
                          {m.role}
                          {m.rating ? ` · ${m.rating.toFixed(1)}` : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      {m.nextSlots.slice(0, 3).map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => onQuickSlot(m.id, slot)}
                          className="px-2.5 py-1.5 text-xs font-semibold tabular-nums rounded-sm bg-[#18181D] text-[#F5F3EE] border border-white/[0.08] hover:bg-[#F0DF26] hover:text-[#0A0A0C] hover:border-[#F0DF26] transition-colors cursor-pointer"
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Dramatic Visual Column */}
          <div className="lg:col-span-5 relative min-h-[400px] sm:min-h-[480px] lg:min-h-[580px] rounded-sm overflow-hidden bg-[#121216] border border-white/[0.08]">
            {!imageError ? (
              <img
                src={HERO_IMAGE}
                alt="Интерьер ZEUS Barbershop: тёмный сланец, зеркала в латунных рамах и кожаные кресла"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover lg:h-full"
              />
            ) : (
              <div className="w-full h-full min-h-[400px] flex flex-col items-center justify-center bg-gradient-to-br from-[#19191F] to-[#0A0A0C] text-[#A6A39C] p-8 text-center">
                <Scissors className="w-10 h-10 text-[#F0DF26] mb-3" />
                <p className="font-display text-3xl text-[#F5F3EE]">
                  ZEUS Barbershop
                </p>
                <p className="text-sm mt-1">{SHOP_INFO.addressFull}</p>
              </div>
            )}

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/92 via-[#0A0A0C]/15 to-[#0A0A0C]/35"
              aria-hidden="true"
            />

            <div className="absolute top-5 right-5">
              <img
                src={SHOP_INFO.logo}
                alt="Эмблема ZEUS Barbershop ESTD 2024"
                className="w-20 h-20 md:w-24 md:h-24 rounded-full shadow-2xl"
              />
            </div>

            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs text-[#F0DF26] font-semibold">
                  {SHOP_INFO.city} · {SHOP_INFO.landmark}
                </p>
                <p className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5F3EE] leading-tight mt-0.5">
                  Стрижка 90 с. · Борода 50 с.
                </p>
              </div>
              <span className="text-xs sm:text-sm tabular-nums text-[#F5F3EE]/90 whitespace-nowrap shrink-0">
                10:00 — 22:00
              </span>
            </div>
          </div>
        </div>

        {/* Full-width 4-column verified facts strip */}
        <div className="mt-10 md:mt-12 pt-8 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          <div>
            <p className="font-display text-3xl md:text-4xl font-bold text-[#F0DF26] tabular-nums leading-none">
              19 услуг
            </p>
            <p className="mt-2 text-sm text-[#A6A39C]">
              Стрижки, борода, чистка лица, био-завивка
            </p>
          </div>
          <div>
            <p className="font-display text-3xl md:text-4xl font-bold text-[#F5F3EE] tabular-nums leading-none">
              Nishman
            </p>
            <p className="mt-2 text-sm text-[#A6A39C]">
              Профессиональный стайлинг и уход
            </p>
          </div>
          <div>
            <p className="font-display text-3xl md:text-4xl font-bold text-[#F5F3EE] leading-none">
              Обучение
            </p>
            <p className="mt-2 text-sm text-[#A6A39C]">
              Практические курсы в действующем зале
            </p>
          </div>
          <div>
            <p className="font-display text-3xl md:text-4xl font-bold text-[#F5F3EE] tabular-nums leading-none">
              10:00 — 22:00
            </p>
            <p className="mt-2 text-sm text-[#A6A39C]">
              Ежедневно · ул. Саъдии Шерози, 11/2
            </p>
          </div>
        </div>
      </div>

      {/* Kinetic gold brand ticker */}
      <div className="bg-[#F0DF26] text-[#0A0A0C] py-2.5 overflow-hidden border-t border-[#F0DF26]">
        <div className="zeus-marquee-track font-display font-bold text-sm md:text-base tracking-[0.06em] uppercase">
          {[...BRAND_MARQUEE_ITEMS, ...BRAND_MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center px-6 whitespace-nowrap">
              <span>{item}</span>
              <span className="ml-6 text-[#0A0A0C]/40" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
