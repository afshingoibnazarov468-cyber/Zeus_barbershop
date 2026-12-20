import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Trash2, X } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';
import type { BookingRecord } from '../types/booking';
import {
  buildBookingShareText,
  buildWhatsAppUrl,
  formatDuration,
  formatSomoniRange,
} from '../utils/storage';

interface MyBookingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: BookingRecord[];
  onCancelBooking: (bookingId: string) => void;
  onJumpToBooking: () => void;
}

export function MyBookingsDrawer({
  isOpen,
  onClose,
  bookings,
  onCancelBooking,
  onJumpToBooking,
}: MyBookingsDrawerProps) {
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = async (booking: BookingRecord) => {
    try {
      await navigator.clipboard.writeText(buildBookingShareText(booking));
      setCopiedId(booking.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore silently
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Мои записи"
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-xs"
        onClick={onClose}
      />

      <aside className="relative w-full max-w-md bg-[#121216] border-l border-white/[0.1] h-full flex flex-col">
        <div className="px-6 py-5 border-b border-white/[0.08] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={SHOP_INFO.logo}
              alt="ZEUS"
              className="w-9 h-9 rounded-full shrink-0"
            />
            <div>
              <h2 className="font-display text-2xl font-bold uppercase text-[#F5F3EE] leading-none">
                Мои записи
              </h2>
              <p className="text-xs text-[#A6A39C] mt-1">
                Сохранены локально в браузере
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть панель записей"
            className="w-10 h-10 inline-flex items-center justify-center rounded-sm text-[#A6A39C] hover:text-[#F5F3EE] hover:bg-white/[0.05] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {bookings.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base font-semibold text-[#F5F3EE]">
                У вас пока нет записей
              </p>
              <p className="mt-2 text-sm text-[#A6A39C] max-w-xs mx-auto">
                Выберите услуги в прайсе и оформите удобное время у Кодира,
                Фаридуна или Саида.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToBooking();
                }}
                className="mt-6 px-6 py-3 text-sm font-bold text-[#0A0A0C] bg-[#F0DF26] hover:bg-[#F7EB59] rounded-sm transition-colors cursor-pointer"
              >
                Перейти к записи
              </button>
            </div>
          ) : (
            bookings.map((booking) => {
              const isCancelled = booking.status === 'cancelled';
              const isConfirming = confirmCancelId === booking.id;
              return (
                <div
                  key={booking.id}
                  className={`p-4 rounded-sm border ${
                    isCancelled
                      ? 'bg-[#0A0A0C]/50 border-white/[0.06] opacity-70'
                      : 'bg-[#0A0A0C] border-white/[0.1]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-[#F0DF26] tabular-nums">
                      {booking.id}
                    </span>
                    <span className="text-xs text-[#A6A39C]">
                      {isCancelled ? 'Отменена' : 'Сохранена'}
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-semibold text-[#F5F3EE] tabular-nums">
                    {booking.dateLabel} · {booking.time}
                  </p>
                  <p className="mt-1 text-sm text-[#A6A39C]">
                    {booking.serviceTitles.join(', ')}
                  </p>
                  <p className="mt-1 text-xs text-[#A6A39C]/80">
                    {booking.barberName}
                    <span className="mx-1.5 text-white/20">·</span>
                    <span className="tabular-nums text-[#F5F3EE]/90">
                      {formatSomoniRange(
                        booking.totalPriceMin,
                        booking.totalPriceMax,
                      )}{' '}
                      ({formatDuration(booking.totalDurationMin)})
                    </span>
                  </p>

                  {!isCancelled && (
                    <div className="mt-4 pt-3 border-t border-white/[0.06] flex flex-wrap items-center gap-2">
                      <a
                        href={buildWhatsAppUrl(
                          SHOP_INFO.whatsappDigits,
                          buildBookingShareText(booking),
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-[#0A0A0C] bg-[#F0DF26] hover:bg-[#F7EB59] rounded-sm transition-colors"
                      >
                        <span>WhatsApp</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy(booking)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#F5F3EE] border border-white/15 hover:border-[#F0DF26] rounded-sm transition-colors cursor-pointer"
                      >
                        {copiedId === booking.id ? (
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

                      {isConfirming ? (
                        <div className="ml-auto flex items-center gap-2 text-xs">
                          <button
                            type="button"
                            onClick={() => {
                              onCancelBooking(booking.id);
                              setConfirmCancelId(null);
                            }}
                            className="text-red-400 hover:text-red-300 font-semibold cursor-pointer"
                          >
                            Да, отменить
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmCancelId(null)}
                            className="text-[#A6A39C] hover:text-[#F5F3EE] cursor-pointer"
                          >
                            Нет
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmCancelId(booking.id)}
                          aria-label={`Отменить запись ${booking.id}`}
                          className="ml-auto inline-flex items-center gap-1 px-2 py-1.5 text-xs text-[#A6A39C] hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Отменить</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
}
