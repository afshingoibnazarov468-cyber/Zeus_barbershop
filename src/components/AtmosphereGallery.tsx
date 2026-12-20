import { useState } from 'react';
import { ArrowUpRight, Scissors, X } from 'lucide-react';
import { GALLERY_PHOTOS, SHOP_INFO } from '../data/shopData';
import type { GalleryPhoto } from '../types/booking';

export function AtmosphereGallery() {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const handleImageError = (id: string) => {
    setFailedIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="gallery" className="py-16 md:py-24 border-b border-white/[0.08]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F0DF26]">
              Атмосфера и стиль
            </p>
            <h2 className="mt-2 font-display font-bold uppercase text-[#F5F3EE] text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.02]">
              Внимание к линиям и деталям
            </h2>
          </div>

          <a
            href={SHOP_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5F3EE] border-b border-[#F0DF26]/60 hover:border-[#F0DF26] hover:text-[#F0DF26] pb-1 transition-colors whitespace-nowrap shrink-0 self-start sm:self-end"
          >
            <span>Больше работ в {SHOP_INFO.instagramHandle}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-2 gap-4 md:gap-5">
          {GALLERY_PHOTOS.map((photo, idx) => {
            const isFailed = failedIds[photo.id];
            const heightClass =
              idx === 0
                ? 'h-[380px] md:h-full min-h-[380px] md:min-h-[540px]'
                : 'h-[260px] md:h-[260px]';

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                className={`${photo.aspectClass} ${heightClass} group relative overflow-hidden rounded-sm bg-[#121216] border border-white/[0.08] hover:border-[#F0DF26]/50 text-left transition-colors cursor-pointer`}
              >
                {!isFailed ? (
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(photo.id)}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#121216] text-[#A6A39C] p-6">
                    <Scissors className="w-8 h-8 text-[#F0DF26] mb-2" />
                    <span className="text-sm text-[#F5F3EE]">{photo.caption}</span>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0C]/92 via-[#0A0A0C]/45 to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-display text-xl uppercase font-semibold text-[#F5F3EE] leading-tight">
                    {photo.caption}
                  </p>
                  <p className="mt-1 text-xs text-[#A6A39C]">{photo.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.caption}
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            aria-label="Закрыть просмотр фото"
            className="absolute top-5 right-5 w-11 h-11 inline-flex items-center justify-center rounded-sm bg-[#19191F] text-[#F5F3EE] hover:text-[#F0DF26] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-[#121216] border border-white/[0.1] rounded-sm overflow-hidden"
          >
            <div className="max-h-[75vh] overflow-hidden bg-[#0A0A0C] flex items-center justify-center">
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl uppercase font-semibold text-[#F5F3EE]">
                  {lightboxPhoto.caption}
                </h3>
                <p className="text-sm text-[#A6A39C] mt-0.5">
                  {lightboxPhoto.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="px-4 py-2 text-xs font-bold text-[#0A0A0C] bg-[#F0DF26] hover:bg-[#F7EB59] rounded-sm transition-colors cursor-pointer"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
