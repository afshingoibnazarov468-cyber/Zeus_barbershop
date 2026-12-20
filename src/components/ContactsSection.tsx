import { useState } from 'react';
import { ArrowUpRight, Check, Copy, MapPin, Maximize2, Phone, X } from 'lucide-react';
import { GUEST_IMPRESSIONS, SHOP_INFO } from '../data/shopData';

export function ContactsSection() {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [mapZoomOpen, setMapZoomOpen] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(SHOP_INFO.phoneDisplay);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Ignore silently
    }
  };

  return (
    <section id="contacts" className="py-16 md:py-24 bg-[#0D0D10]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        {/* Verified guest impressions */}
        <div className="pb-16 mb-16 border-b border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F0DF26]">
                Оценки гостей
              </p>
              <h2 className="mt-2 font-display font-bold uppercase text-[#F5F3EE] text-[clamp(2rem,3.2vw,2.8rem)] leading-[1.06]">
                Рейтинг {SHOP_INFO.ratingScore} в {SHOP_INFO.ratingSource}
              </h2>
            </div>
            <a
              href={SHOP_INFO.twoGisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F3EE] border-b border-white/20 hover:border-[#F0DF26] hover:text-[#F0DF26] pb-1 transition-colors self-start sm:self-end"
            >
              <span>Смотреть карточку в 2ГИС</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {GUEST_IMPRESSIONS.map((item) => (
              <div
                key={item.id}
                className="p-6 bg-[#121216] border border-white/[0.08] rounded-sm flex flex-col justify-between"
              >
                <p className="text-sm text-[#F5F3EE]/90 leading-relaxed">
                  {item.text}
                </p>
                <p className="mt-5 pt-4 border-t border-white/[0.06] text-xs text-[#A6A39C]">
                  {item.focus}
                  <span className="mx-2 text-white/20">·</span>
                  {item.source}
                  <span className="mx-2 text-white/20">·</span>
                  <span className="tabular-nums text-[#F0DF26] font-semibold">
                    {item.rating}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact details & REAL map photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F0DF26]">
                Контакты и адрес
              </p>
              <h2 className="mt-2 font-display font-bold uppercase text-[#F5F3EE] text-[clamp(2.2rem,3.6vw,3.2rem)] leading-[1.04]">
                Как нас найти в Душанбе
              </h2>

              <dl className="mt-8 space-y-6 text-sm">
                <div className="pb-5 border-b border-white/[0.08]">
                  <dt className="text-[#A6A39C]">Точный адрес</dt>
                  <dd className="mt-1.5 text-lg font-semibold text-[#F5F3EE]">
                    {SHOP_INFO.addressFull}
                  </dd>
                  <dd className="mt-1 text-sm text-[#A6A39C]">
                    {SHOP_INFO.landmark} · {SHOP_INFO.district}
                  </dd>
                </div>

                <div className="pb-5 border-b border-white/[0.08]">
                  <dt className="text-[#A6A39C]">Режим работы</dt>
                  <dd className="mt-1.5 text-lg font-semibold text-[#F5F3EE] tabular-nums">
                    Стрижем и бреем ежедневно, 10:00 — 22:00
                  </dd>
                </div>

                <div className="pb-5 border-b border-white/[0.08] flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <dt className="text-[#A6A39C]">Основной телефон и WhatsApp</dt>
                    <dd className="mt-1.5">
                      <a
                        href={`tel:${SHOP_INFO.phoneHref}`}
                        className="text-xl font-bold text-[#F0DF26] hover:text-[#F7EB59] transition-colors tabular-nums"
                      >
                        {SHOP_INFO.phoneDisplay}
                      </a>
                    </dd>
                    <dd className="mt-1.5 text-xs text-[#A6A39C]">
                      Доп. номер:{' '}
                      <a
                        href={`tel:${SHOP_INFO.secondaryPhoneHref}`}
                        className="text-[#F5F3EE] hover:text-[#F0DF26] tabular-nums"
                      >
                        {SHOP_INFO.secondaryPhoneDisplay}
                      </a>
                    </dd>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F5F3EE] border border-white/15 rounded-sm hover:border-[#F0DF26] transition-colors cursor-pointer"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#F0DF26]" />
                        <span>Скопировано</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Копировать</span>
                      </>
                    )}
                  </button>
                </div>

                <div>
                  <dt className="text-[#A6A39C]">Instagram</dt>
                  <dd className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={SHOP_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-lg font-semibold text-[#F5F3EE] hover:text-[#F0DF26] transition-colors"
                    >
                      <span>{SHOP_INFO.instagramHandle}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#F0DF26]" />
                    </a>
                    <span className="text-xs text-[#A6A39C]">
                      {SHOP_INFO.instagramStats}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={SHOP_INFO.twoGisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#0A0A0C] bg-[#F0DF26] hover:bg-[#F7EB59] rounded-sm transition-colors"
              >
                <span>Маршрут в 2ГИС</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={SHOP_INFO.yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#F5F3EE] border border-white/15 hover:border-[#F0DF26] rounded-sm transition-colors"
              >
                <span>Яндекс Карты</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={`tel:${SHOP_INFO.phoneHref}`}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#A6A39C] hover:text-[#F5F3EE] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Позвонить</span>
              </a>
            </div>
          </div>

          {/* Exact uploaded map photo with click-to-enlarge */}
          <div className="lg:col-span-6 bg-[#121216] border border-white/[0.1] rounded-sm p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 text-xs text-[#A6A39C] mb-3">
              <span className="inline-flex items-center gap-1.5 text-[#F5F3EE] font-medium">
                <MapPin className="w-4 h-4 text-[#F0DF26]" aria-hidden="true" />
                Точная точка на карте (у Цирка)
              </span>
              <button
                type="button"
                onClick={() => setMapZoomOpen(true)}
                className="inline-flex items-center gap-1 text-[#F0DF26] hover:underline cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Увеличить</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMapZoomOpen(true)}
              className="group relative w-full overflow-hidden rounded-sm border border-white/[0.08] bg-[#0A0A0C] cursor-pointer text-left"
              aria-label="Открыть фото карты с точным адресом ZEUS Barbershop крупнее"
            >
              <img
                src={SHOP_INFO.mapPhoto}
                alt="Точное расположение ZEUS Barbershop на карте: город Душанбе, улица Саъдии Шерози 11/2, ориентир Цирк, дом Akfa"
                className="w-full h-[380px] sm:h-[440px] object-cover object-bottom transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A0A0C]/85 to-transparent"
                aria-hidden="true"
              />
              <p className="absolute bottom-3 left-4 right-4 text-xs text-[#F5F3EE] flex items-center justify-between gap-2">
                <span>г. Душанбе, ул. Саъдии Шерози, 11/2</span>
                <span className="text-[#F0DF26] font-semibold">Открыть фото</span>
              </p>
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox for full map photo */}
      {mapZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Точный адрес ZEUS Barbershop на карте"
          onClick={() => setMapZoomOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setMapZoomOpen(false)}
            aria-label="Закрыть карту"
            className="absolute top-5 right-5 w-11 h-11 inline-flex items-center justify-center rounded-sm bg-[#19191F] text-[#F5F3EE] hover:text-[#F0DF26] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-lg w-full bg-[#121216] border border-white/[0.1] rounded-sm overflow-hidden"
          >
            <img
              src={SHOP_INFO.mapPhoto}
              alt="Наш адрес: город Душанбе, улица Саъдии Шерози 11/2"
              className="w-full max-h-[82vh] object-contain bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
}
